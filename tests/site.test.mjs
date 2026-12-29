import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const webRoot = path.resolve(import.meta.dirname, '..');

describe('Site integrity and business rules', () => {
  it('excludes EPP from active services, navigation, and contact dropdown', () => {
    const servicesSrc = fs.readFileSync(
      path.join(webRoot, 'src/data/services.ts'),
      'utf8',
    );
    const siteSrc = fs.readFileSync(
      path.join(webRoot, 'src/config/site.ts'),
      'utf8',
    );
    assert.doesNotMatch(servicesSrc, /epp/i);
    assert.doesNotMatch(siteSrc, /epp/i);
  });

  it('hides unconfirmed legacy phone and email across UI pages and exposes temporary contact placeholders from SITE.contact', () => {
    const filesToCheck = [
      'src/config/site.ts',
      'src/components/ContactSection.astro',
      'src/components/Footer.astro',
      'src/pages/index.astro',
      'src/pages/laboratorio.astro',
      'src/pages/consultoria-stps.astro',
      'src/pages/capacitacion.astro',
      'src/pages/contacto.astro',
      'src/layouts/CampaignModuleLayout.astro',
    ];
    for (const rel of filesToCheck) {
      const content = fs.readFileSync(path.join(webRoot, rel), 'utf8');
      assert.doesNotMatch(content, /722\s*722\s*2581|527227222581/, `Found unconfirmed phone in ${rel}`);
      assert.doesNotMatch(content, /atencionaclientes@diseindustrial\.com/i, `Found unconfirmed email in ${rel}`);
    }

    const siteSrc = fs.readFileSync(path.join(webRoot, 'src/config/site.ts'), 'utf8');
    assert.match(siteSrc, /showDirectChannels:\s*true/);
    assert.match(siteSrc, /ejemplo@diseindustrial\.com/);

    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    const contactSrc = fs.readFileSync(path.join(webRoot, 'src/components/ContactSection.astro'), 'utf8');
    const footerSrc = fs.readFileSync(path.join(webRoot, 'src/components/Footer.astro'), 'utf8');
    assert.match(homeSrc, /SITE\.contact\.phoneDisplay/);
    assert.match(contactSrc, /SITE\.contact\.phoneDisplay/);
    assert.match(footerSrc, /SITE\.contact\.phoneDisplay/);
    assert.doesNotMatch(contactSrc, /Al enviar esta solicitud, compartes estos datos/i);
  });

  it('separates Nombre and Empresa into distinct inputs in ContactSection', () => {
    const contactSrc = fs.readFileSync(
      path.join(webRoot, 'src/components/ContactSection.astro'),
      'utf8',
    );
    assert.match(contactSrc, /id="name"/);
    assert.match(contactSrc, /id="company"/);
    assert.doesNotMatch(contactSrc, /Nombre y empresa/i);
  });

  it('uses aria-selected hover states on laboratory and training tabs so active text stays visible on hover', () => {
    for (const rel of ['src/pages/laboratorio.astro', 'src/pages/capacitacion.astro']) {
      const src = fs.readFileSync(path.join(webRoot, rel), 'utf8');
      assert.match(src, /aria-selected:hover:bg-navy-800/);
      assert.doesNotMatch(src, /classList\.toggle\('bg-navy-900'/);
    }
  });

  it('renders general FAQs on the Home page right after services and avoids duplicating them on STPS', () => {
    const homeSrc = fs.readFileSync(
      path.join(webRoot, 'src/pages/index.astro'),
      'utf8',
    );
    const stpsSrc = fs.readFileSync(
      path.join(webRoot, 'src/pages/consultoria-stps.astro'),
      'utf8',
    );
    const servicesPos = homeSrc.indexOf('id="servicios"');
    const faqPos = homeSrc.indexOf('<FaqSection');
    const contactPos = homeSrc.indexOf('<ContactSection');
    assert.ok(servicesPos > -1 && faqPos > servicesPos && contactPos > faqPos);
    assert.doesNotMatch(stpsSrc, /FaqSection/);
  });

  it('orders services as STPS, Capacitación, Laboratorio Acreditado, Protección Civil, Gestión Ambiental', async () => {
    const { ACTIVE_SERVICES } = await import('../src/data/services.ts');
    assert.deepEqual(
      ACTIVE_SERVICES.map((s) => s.title),
      [
        'Consultoría STPS',
        'Capacitación',
        'Laboratorio Acreditado',
        'Protección Civil',
        'Gestión Ambiental',
      ],
    );
    const servicesSrc = fs.readFileSync(path.join(webRoot, 'src/data/services.ts'), 'utf8');
    const labPageSrc = fs.readFileSync(path.join(webRoot, 'src/pages/laboratorio.astro'), 'utf8');
    const siteSrc = fs.readFileSync(path.join(webRoot, 'src/config/site.ts'), 'utf8');
    assert.doesNotMatch(servicesSrc, /Laboratorio Industrial/i);
    assert.doesNotMatch(labPageSrc, /Laboratorio Industrial/i);
    assert.match(siteSrc, /label:\s*'Laboratorio Acreditado'/);
  });

  it('shows Mexico national coverage + Colombia for training, removes Toluca-only STPS text, and defers Why DISE block', () => {
    const stpsSrc = fs.readFileSync(path.join(webRoot, 'src/data/stps.ts'), 'utf8');
    const siteSrc = fs.readFileSync(path.join(webRoot, 'src/config/site.ts'), 'utf8');
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    assert.doesNotMatch(stpsSrc, /Toluca,\s*Lerma,\s*Metepec/i);
    assert.match(siteSrc, /República Mexicana/i);
    assert.match(siteSrc, /Colombia/i);
    assert.doesNotMatch(homeSrc, /Por qué elegir DISE/i);
  });

  it('contains 25 updated laboratory studies (NADF-005-2013, NOM-010-2014, NOM-052 updated; no CRETI, RPBI, NOM-161, or bio-infeccioso)', async () => {
    const { LAB_STUDIES } = await import('../src/data/laboratory.ts');
    assert.equal(LAB_STUDIES.length, 25, `Expected 25 studies, found ${LAB_STUDIES.length}`);
    const ids = new Set(LAB_STUDIES.map((s) => s.id));
    assert.equal(ids.size, 25, 'Duplicate laboratory study ID found');
    assert.ok(ids.has('nadf-005-ambt-2013'));
    assert.ok(!ids.has('nadf-005-ambt-2006'));
    assert.ok(ids.has('nom-010-stps-2014'));
    assert.ok(!ids.has('analisis-creti'));
    assert.ok(!ids.has('biologico-infeccioso'));
    assert.ok(!ids.has('nom-161-semarnat-2011'));
    assert.ok(!ids.has('nom-087-semarnat-ssa1-2002'));
    const nom052 = LAB_STUDIES.find((s) => s.id === 'nom-052-semarnat-2005');
    assert.match(nom052.name, /Caracterización de peligrosidad de residuos/i);
  });

  it('matches accents, missing hyphens in NOM codes, and 1-letter typos in smart search', async () => {
    const { matchesSmartSearch } = await import('../src/lib/search.ts');
    assert.equal(
      matchesSmartSearch('iluminacion', 'NOM-025-STPS-2008 Iluminación Evaluación de niveles de iluminación', 'NOM-025-STPS-2008'),
      true,
    );
    assert.equal(
      matchesSmartSearch('iluminacin', 'NOM-025-STPS-2008 Iluminación Evaluación de niveles de iluminación', 'NOM-025-STPS-2008'),
      true,
    );
    assert.equal(
      matchesSmartSearch('nom011', 'NOM-011-STPS-2001 Ruido Exposición laboral al ruido', 'NOM-011-STPS-2001'),
      true,
    );
    assert.equal(
      matchesSmartSearch('nom 010', 'NOM-010-STPS-2014 Agentes químicos contaminantes', 'NOM-010-STPS-2014'),
      true,
    );
    assert.equal(
      matchesSmartSearch('nadf005', 'NADF-005-AMBT-2013 CDMX Emisiones sonoras', 'NADF-005-AMBT-2013'),
      true,
    );
    assert.equal(
      matchesSmartSearch('quimicos', 'NOM-010-STPS-2014 Agentes químicos contaminantes', 'NOM-010-STPS-2014'),
      true,
    );
    assert.equal(
      matchesSmartSearch('radiacion nuclear submarina', 'NOM-025-STPS-2008 Iluminación', 'NOM-025-STPS-2008'),
      false,
    );
  });

  it('contains all 43 real training courses across 6 categories (no detailed syllabi) with Mexico and Colombia coverage', async () => {
    const { TRAINING_CATEGORIES } = await import('../src/data/training.ts');
    assert.equal(TRAINING_CATEGORIES.length, 6);
    const totalCourses = TRAINING_CATEGORIES.reduce((acc, c) => acc + c.courses.length, 0);
    assert.equal(totalCourses, 43, `Expected 43 courses, found ${totalCourses}`);
    const capSrc = fs.readFileSync(path.join(webRoot, 'src/pages/capacitacion.astro'), 'utf8');
    assert.match(capSrc, /Colombia/i);
    assert.match(capSrc, /matchesSmartSearch/);
  });

  it('provides selectable NOM-STPS catalog with smart search and selection tray on Consultoría STPS', async () => {
    const { STPS_NORMS } = await import('../src/data/stps.ts');
    assert.ok(Array.isArray(STPS_NORMS) && STPS_NORMS.length >= 25, 'Expected selectable NOM-STPS catalog');
    const codes = new Set(STPS_NORMS.map((n) => n.code));
    assert.ok(codes.has('NOM-001-STPS-2008'));
    assert.ok(codes.has('NOM-002-STPS-2010'));
    assert.ok(codes.has('NOM-030-STPS-2009'));
    assert.ok(codes.has('NOM-035-STPS-2018'));

    const stpsPage = fs.readFileSync(path.join(webRoot, 'src/pages/consultoria-stps.astro'), 'utf8');
    assert.match(stpsPage, /matchesSmartSearch/);
    assert.match(stpsPage, /dise:open-contact-form/);
    assert.match(stpsPage, /type="checkbox"/);
  });

  it('provides selectable Gestión Ambiental catalog including NOM-161-SEMARNAT and NOM-087 RPBI advisory', async () => {
    const { ENVIRONMENTAL_SERVICES } = await import('../src/data/environmental.ts');
    assert.ok(Array.isArray(ENVIRONMENTAL_SERVICES) && ENVIRONMENTAL_SERVICES.length >= 9);
    const joined = JSON.stringify(ENVIRONMENTAL_SERVICES);
    assert.match(joined, /NOM-161-SEMARNAT/i);
    assert.match(joined, /NOM-087/i);
    assert.match(joined, /identificar, separar, envasar y almacenar RPBI/i);
    assert.match(joined, /Cédula de Operación Anual/i);
    assert.match(joined, /Manifestación de Impacto Ambiental/i);

    const envPage = fs.readFileSync(path.join(webRoot, 'src/pages/gestion-ambiental.astro'), 'utf8');
    assert.match(envPage, /dise:open-contact-form/);
    assert.match(envPage, /type="checkbox"/);
  });

  it('provides selectable Protección Civil catalog excluding Unidad Interna and separating electrical and gas dictámenes', async () => {
    const { CIVIL_PROTECTION_SERVICES } = await import('../src/data/civilProtection.ts');
    assert.ok(Array.isArray(CIVIL_PROTECTION_SERVICES) && CIVIL_PROTECTION_SERVICES.length >= 6);
    const titles = CIVIL_PROTECTION_SERVICES.map((s) => s.title);
    assert.ok(titles.some((t) => /Dictamen eléctrico/i.test(t)), 'Missing separate Dictamen eléctrico');
    assert.ok(titles.some((t) => /Dictamen de gas/i.test(t)), 'Missing separate Dictamen de gas');
    assert.ok(!titles.some((t) => /eléctrico y de gas/i.test(t)), 'Electrical and gas dictámenes must be separated');

    const pcDataSrc = fs.readFileSync(path.join(webRoot, 'src/data/civilProtection.ts'), 'utf8');
    const pcPageSrc = fs.readFileSync(path.join(webRoot, 'src/pages/proteccion-civil.astro'), 'utf8');
    assert.doesNotMatch(pcDataSrc, /unidad interna/i);
    assert.doesNotMatch(pcPageSrc, /unidad interna/i);
    assert.match(pcPageSrc, /dise:open-contact-form/);
    assert.match(pcPageSrc, /type="checkbox"/);
  });

  it('preserves accreditation disclaimer and never claims own EMA/STPS accreditation', () => {
    const siteSrc = fs.readFileSync(
      path.join(webRoot, 'src/config/site.ts'),
      'utf8',
    );
    assert.match(siteSrc, /no implica que DISE Industrial posea acreditación propia/i);
  });

  it('keeps tracking payload builder strictly PII-free', async () => {
    const { buildTrackingPayload } = await import('../src/lib/tracking.ts');
    const result = buildTrackingPayload({
      event: 'contact_intent',
      contact_channel: 'email',
      contact_placement: 'formulario',
      landing_page: 'laboratorio',
      name: 'Juan Perez',
      company: 'Planta Toluca',
      email: 'juan@empresa.com',
      details: 'Secreto industrial',
    });
    assert.deepEqual(result, {
      event: 'contact_intent',
      contact_channel: 'email',
      contact_placement: 'formulario',
      landing_page: 'laboratorio',
    });
  });

  it('formats separated name+company cleanly and preserves /contacto.php CSRF+JSON contract', async () => {
    const { formatContactIdentity, submitContactForm } =
      await import('../src/lib/contact.ts');

    assert.equal(formatContactIdentity('Laura Méndez', 'Planta Lerma'), 'Laura Méndez — Planta Lerma');
    assert.equal(formatContactIdentity('Laura Méndez', ''), 'Laura Méndez');

    const calls = [];
    const fakeFetch = async (url, init = {}) => {
      calls.push({ url, init });
      if (!init.method || init.method === 'GET') {
        return {
          ok: true,
          json: async () => ({ token: 'csrf-123' }),
        };
      }
      return {
        ok: true,
        json: async () => ({ ok: true, status: 'smtp_accepted' }),
      };
    };

    const res = await submitContactForm(
      '/contacto.php',
      {
        name: 'Laura Méndez',
        company: 'Planta Lerma',
        email: 'ops@planta.mx',
        service: 'Consultoría STPS',
        details: 'Diagnóstico anual',
        page: 'consultoria-stps',
      },
      fakeFetch,
    );
    assert.equal(res.ok, true);
    assert.equal(calls.length, 2);
    assert.equal(calls[1].init.headers['X-DISE-Token'], 'csrf-123');
    const body = JSON.parse(calls[1].init.body);
    assert.equal(body.name, 'Laura Méndez — Planta Lerma');
    assert.equal(body.company, 'Planta Lerma');
    assert.equal(body.page, 'consultoria-stps');
  });

  it('uses compact ContactSection by default and full variant only on /contacto/', () => {
    const contactSrc = fs.readFileSync(
      path.join(webRoot, 'src/components/ContactSection.astro'),
      'utf8',
    );
    assert.match(contactSrc, /variant\?:\s*'full'\s*\|\s*'compact'/);
    assert.match(contactSrc, /variant\s*=\s*'compact'/);
    assert.match(contactSrc, /isFull\s*&&/);

    const contactoPage = fs.readFileSync(
      path.join(webRoot, 'src/pages/contacto.astro'),
      'utf8',
    );
    assert.match(contactoPage, /variant="full"/);

    for (const rel of [
      'src/pages/index.astro',
      'src/pages/laboratorio.astro',
      'src/pages/consultoria-stps.astro',
      'src/pages/gestion-ambiental.astro',
      'src/pages/capacitacion.astro',
      'src/pages/proteccion-civil.astro',
    ]) {
      const pageSrc = fs.readFileSync(path.join(webRoot, rel), 'utf8');
      assert.doesNotMatch(pageSrc, /variant="full"/, `Unexpected variant="full" in ${rel}`);
    }
  });

  it('collapses compact ContactSection form on mobile and auto-expands on anchor or custom event', () => {
    const contactSrc = fs.readFileSync(
      path.join(webRoot, 'src/components/ContactSection.astro'),
      'utf8',
    );
    assert.match(contactSrc, /id="contactFormToggle"/);
    assert.match(contactSrc, /id="contactFormWrap"/);
    assert.match(contactSrc, /Solicitar propuesta/);
    assert.match(contactSrc, /hidden lg:block/);
    assert.match(contactSrc, /dise:open-contact-form/);
    assert.match(contactSrc, /hashchange/);

    for (const rel of ['src/pages/laboratorio.astro', 'src/pages/capacitacion.astro']) {
      const pageSrc = fs.readFileSync(path.join(webRoot, rel), 'utf8');
      assert.match(pageSrc, /dise:open-contact-form/, `Missing dise:open-contact-form dispatch in ${rel}`);
    }
  });

  it('routes Navbar "Cotizar" CTA to #contacto on service pages and /contacto/ elsewhere', () => {
    const navbarSrc = fs.readFileSync(
      path.join(webRoot, 'src/components/Navbar.astro'),
      'utf8',
    );
    assert.match(navbarSrc, /const isServicePage = SITE\.nav\.some/);
    assert.match(navbarSrc, /const quoteHref = isServicePage \? '#contacto' : '\/contacto\/'/);
    assert.match(navbarSrc, /href=\{quoteHref\}/);
  });

  it('integrates curated editorial photography across Home and all 5 service pages', () => {
    const expectedAssets = [
      'src/assets/images/home-planta-industrial.webp',
      'src/assets/images/stps-auditoria-planta.webp',
      'src/assets/images/capacitacion-montacargas.webp',
      'src/assets/images/laboratorio-tubos-ensayo.webp',
      'src/assets/images/proteccion-civil-brigada.webp',
      'src/assets/images/gestion-ambiental-planta-agua.webp',
    ];
    for (const rel of expectedAssets) {
      assert.ok(fs.existsSync(path.join(webRoot, rel)), `Missing image asset: ${rel}`);
    }

    const pages = [
      'src/pages/index.astro',
      'src/pages/consultoria-stps.astro',
      'src/pages/capacitacion.astro',
      'src/pages/laboratorio.astro',
      'src/pages/proteccion-civil.astro',
      'src/pages/gestion-ambiental.astro',
    ];
    for (const rel of pages) {
      const pageSrc = fs.readFileSync(path.join(webRoot, rel), 'utf8');
      assert.match(pageSrc, /import EditorialPhoto from '\.\.\/components\/EditorialPhoto\.astro'/, `Missing EditorialPhoto import in ${rel}`);
      assert.match(pageSrc, /<EditorialPhoto[\s\S]*?alt="[^"]{15,}"/, `Missing descriptive alt text on EditorialPhoto in ${rel}`);
    }
  });
});

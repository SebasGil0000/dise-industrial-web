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
    assert.match(homeSrc, /SITE\.contact\.whatsappDisplay/);
    assert.match(homeSrc, /SITE\.contact\.email/);
    assert.match(contactSrc, /SITE\.contact\.phoneDisplay/);
    assert.doesNotMatch(footerSrc, /Contacto directo|Ir al formulario|tel:|mailto:|wa\.me/i, 'Footer should not duplicate direct contact channels or form CTA');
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
    assert.doesNotMatch(contactSrc, /Toluca/i);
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
    const contactPos = homeSrc.indexOf('id="contacto"');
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

  it('keeps Home hero and footer focused on Mexico, scopes Colombia strictly to Capacitación, and places Why DISE bridge between hero and services', () => {
    const stpsSrc = fs.readFileSync(path.join(webRoot, 'src/data/stps.ts'), 'utf8');
    const siteSrc = fs.readFileSync(path.join(webRoot, 'src/config/site.ts'), 'utf8');
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    const servicesSrc = fs.readFileSync(path.join(webRoot, 'src/data/services.ts'), 'utf8');
    const proposalDataSrc = fs.readFileSync(path.join(webRoot, 'src/data/proposalData.ts'), 'utf8');

    assert.doesNotMatch(stpsSrc, /Toluca,\s*Lerma,\s*Metepec/i);
    assert.match(siteSrc, /República Mexicana/i);
    assert.match(siteSrc, /trainingInternational:[\s\S]*?Colombia/i);
    assert.doesNotMatch(siteSrc, /summary:\s*'[^']*Colombia/i);
    assert.doesNotMatch(homeSrc, /Colombia/i);
    assert.match(servicesSrc, /MÉXICO · COLOMBIA/);

    const heroPos = homeSrc.indexOf('id="inicio"');
    const whyPos = homeSrc.indexOf('id="por-que-dise"');
    const servicesPos = homeSrc.indexOf('id="servicios"');
    assert.ok(heroPos > -1 && whyPos > heroPos && servicesPos > whyPos, 'Expected #por-que-dise between #inicio and #servicios');
    assert.match(homeSrc, /¿Por qué elegir DISE\?/);
    assert.match(proposalDataSrc, /Experiencia verificable/);
    assert.match(proposalDataSrc, /Sectores atendidos/);
    assert.match(proposalDataSrc, /Acompañamiento concreto/);
    assert.match(proposalDataSrc, /Pendiente/);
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

  it('integrates curated editorial photography across Home hero, expanding 5-service showcase, and atmospheric backdrops on all 5 service pages', () => {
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

    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    assert.match(homeSrc, /id="homeServiceCarousel"/);
    assert.match(homeSrc, /id="homeScrollRail"/);
    for (const filename of [
      'home-planta-industrial.webp',
      'stps-auditoria-planta.webp',
      'capacitacion-montacargas.webp',
      'laboratorio-tubos-ensayo.webp',
      'proteccion-civil-brigada.webp',
      'gestion-ambiental-planta-agua.webp',
    ]) {
      assert.match(homeSrc, new RegExp(filename.replace(/\./g, '\\.')), `Expected Home image ${filename}`);
    }

    const servicePages = [
      'src/pages/consultoria-stps.astro',
      'src/pages/capacitacion.astro',
      'src/pages/laboratorio.astro',
      'src/pages/proteccion-civil.astro',
      'src/pages/gestion-ambiental.astro',
    ];
    for (const rel of servicePages) {
      const pageSrc = fs.readFileSync(path.join(webRoot, rel), 'utf8');
      assert.match(pageSrc, /import EditorialPhoto from '\.\.\/components\/EditorialPhoto\.astro'/, `Missing EditorialPhoto import in ${rel}`);
      assert.match(pageSrc, /<EditorialPhoto[\s\S]*?variant="backdrop"/, `Expected backdrop EditorialPhoto in ${rel}`);
      assert.match(pageSrc, /<EditorialPhoto[\s\S]*?alt="[^"]{15,}"/, `Expected descriptive alt text on EditorialPhoto in ${rel}`);
    }
  });

  it('removes the top contact bar from Home header and lists phone, WhatsApp, and email one per row in the hero', () => {
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    const headerMatch = homeSrc.match(/<header[\s\S]*?<\/header>/);
    const heroMatch = homeSrc.match(/<section[\s\S]*?id="inicio"[\s\S]*?<\/section>/);
    assert.ok(headerMatch, 'Expected <header> in index.astro');
    assert.ok(heroMatch, 'Expected #inicio hero <section> in index.astro');

    assert.doesNotMatch(headerMatch[0], /home_topbar|mailto:|tel:/, 'Top contact bar should be removed from Home header');
    assert.match(heroMatch[0], /<dl\b/, 'Hero contact channels should be structured as rows');
    assert.match(heroMatch[0], /SITE\.contact\.phoneDisplay/);
    assert.match(heroMatch[0], /SITE\.contact\.whatsappDisplay/);
    assert.match(heroMatch[0], /SITE\.contact\.email/);
    assert.match(heroMatch[0], /data-track-channel="email"[\s\S]*?data-track-placement="home_hero"/);
  });

  it('adapts collapsed service carousel typography and padding so Capacitación does not clip in narrow view', () => {
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    assert.match(homeSrc, /\.home-svc-panel\s*\{[\s\S]*?min-w-0|min-width:\s*0/);
    assert.match(homeSrc, /\.home-svc-title\b/);
    assert.match(homeSrc, /\.home-svc-panel\[data-expanded='true'\]\s+\.home-svc-title/);
  });

  it('renders ContactSection form field labels in crisp white tone for legibility', () => {
    const contactSrc = fs.readFileSync(
      path.join(webRoot, 'src/components/ContactSection.astro'),
      'utf8',
    );
    const formMatch = contactSrc.match(/<form[\s\S]*?<\/form>/);
    assert.ok(formMatch, 'Expected <form> in ContactSection.astro');

    const visibleLabels = [
      'for="name"',
      'for="company"',
      'for="reply_email"',
      'for="location"',
      'for="service"',
      'for="details"',
    ];
    for (const attr of visibleLabels) {
      const labelRe = new RegExp(`<label\\s+${attr}[^>]*>`);
      const match = formMatch[0].match(labelRe);
      assert.ok(match, `Missing label ${attr}`);
      assert.match(match[0], /\btext-white(?:\/95)?\b/, `Expected white label tone for ${attr}`);
      assert.doesNotMatch(match[0], /\btext-steel-400\b/, `Unexpected dim text-steel-400 on label ${attr}`);
    }
  });

  it('returns all matching NOM results without a 6-item cap and supports area/service filtering in quick search', async () => {
    const { filterQuickSearch } = await import('../src/lib/search.ts');
    const { STPS_NORMS } = await import('../src/data/stps.ts');
    const { LAB_STUDIES } = await import('../src/data/laboratory.ts');
    const { CIVIL_PROTECTION_SERVICES } = await import('../src/data/civilProtection.ts');
    const { ENVIRONMENTAL_SERVICES } = await import('../src/data/environmental.ts');

    const index = [
      ...STPS_NORMS.map((n) => ({
        code: n.code,
        title: n.name,
        area: 'Consultoría STPS',
        href: '/consultoria-stps/',
        search: `${n.code} ${n.name} ${n.description} ${n.category} stps`,
      })),
      ...LAB_STUDIES.map((s) => ({
        code: s.code,
        title: s.name,
        area: 'Laboratorio Acreditado',
        href: '/laboratorio/',
        search: `${s.code} ${s.name} ${s.description} ${s.authority} ${s.focus} laboratorio`,
      })),
      ...CIVIL_PROTECTION_SERVICES.map((p) => ({
        code: p.tag,
        title: p.title,
        area: 'Protección Civil',
        href: '/proteccion-civil/',
        search: `${p.tag} ${p.title} ${p.description} ${p.group} proteccion civil`,
      })),
      ...ENVIRONMENTAL_SERVICES.map((e) => ({
        code: e.code,
        title: e.title,
        area: 'Gestión Ambiental',
        href: '/gestion-ambiental/',
        search: `${e.code} ${e.title} ${e.description} ${e.track} gestion ambiental`,
      })),
    ];

    const allNom = filterQuickSearch(index, 'NOM', 'all');
    assert.ok(allNom.matches.length > 6, `Expected more than 6 results for "NOM", got ${allNom.matches.length}`);
    assert.equal(allNom.matches.length, allNom.totalForQuery);
    assert.ok((allNom.countsByArea['Consultoría STPS'] || 0) > 6);
    assert.ok((allNom.countsByArea['Laboratorio Acreditado'] || 0) > 6);

    const labNom = filterQuickSearch(index, 'NOM', 'Laboratorio Acreditado');
    assert.ok(labNom.matches.length > 6, `Expected >6 lab NOM matches, got ${labNom.matches.length}`);
    assert.ok(labNom.matches.every((item) => item.area === 'Laboratorio Acreditado'));
    assert.equal(labNom.countsByArea['Consultoría STPS'], allNom.countsByArea['Consultoría STPS']);

    const pcOnly = filterQuickSearch(index, '', 'Protección Civil');
    assert.ok(pcOnly.matches.length >= 6);
    assert.ok(pcOnly.matches.every((item) => item.area === 'Protección Civil'));
  });

  it('includes a scrollable results container and service/area filters in the Home search bar', () => {
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    const searchSectionMatch = homeSrc.match(/<section[\s\S]*?id="buscador"[\s\S]*?<\/section>/);
    assert.ok(searchSectionMatch, 'Expected #buscador section in index.astro');

    assert.match(searchSectionMatch[0], /id="homeQuickFilters"/);
    assert.match(searchSectionMatch[0], /data-search-area=/);
    assert.match(searchSectionMatch[0], /id="homeQuickResultsList"[^>]*overflow-y-auto/);
    assert.match(searchSectionMatch[0], /max-h-/);
    assert.doesNotMatch(homeSrc, /\.slice\(\s*0\s*,\s*6\s*\)/, 'Home quick search must not cap results to 6');
  });

  it('removes duplicate quote CTA next to Explorar in hero and upgrades top menu readability with subtle sweeping bar hover', () => {
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    const navbarSrc = fs.readFileSync(path.join(webRoot, 'src/components/Navbar.astro'), 'utf8');
    const cssSrc = fs.readFileSync(path.join(webRoot, 'src/styles/global.css'), 'utf8');

    const heroMatch = homeSrc.match(/<section[\s\S]*?id="inicio"[\s\S]*?<\/section>/);
    const headerMatch = homeSrc.match(/<header[\s\S]*?<\/header>/);
    assert.ok(heroMatch && headerMatch);

    assert.match(heroMatch[0], /Explorar/);
    assert.doesNotMatch(heroMatch[0], /Solicitar cotización/i, 'Duplicate quote CTA next to Explorar should be removed');

    assert.match(headerMatch[0], /\bhome-header\b/, 'Home header should use feathered gradient class over hero');
    assert.match(homeSrc, /\.home-header\s*\{[\s\S]*?background-color:\s*transparent/);
    assert.match(homeSrc, /\.home-header::before\s*\{[\s\S]*?linear-gradient\(\s*180deg[\s\S]*?rgba\(13,\s*31,\s*51,\s*0\)\s*100%/);
    assert.match(homeSrc, /\.home-header\[data-scrolled='true'\]\s*\{[\s\S]*?background-color:\s*#0d1f33/);
    assert.match(homeSrc, /\.home-header\[data-scrolled='true'\]::before\s*\{[\s\S]*?opacity:\s*0/);
    assert.match(headerMatch[0], /\bnav-link-sweep\b/, 'Home nav links should use subtle sweeping bar animation');
    assert.match(navbarSrc, /\bnav-link-sweep\b/, 'Subpage Navbar links should use subtle sweeping bar animation');
    assert.match(cssSrc, /\.nav-link-sweep::after\s*\{[\s\S]*?scaleX\(0\)/);
    assert.match(cssSrc, /\.nav-link-sweep:hover::after[\s\S]*?scaleX\(1\)/);
  });

  it('places dot + uppercase national coverage above hero H1, removes unwanted subtitles, and adds floating-to-docked contact CTA with "Ponte en contacto" closer', () => {
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    const mapPath = path.join(webRoot, 'src/components/MexicoCoverageMap.astro');
    assert.equal(fs.existsSync(mapPath), false, 'MexicoCoverageMap.astro should be removed');

    const heroMatch = homeSrc.match(/<section[\s\S]*?id="inicio"[\s\S]*?<\/section>/);
    assert.ok(heroMatch, 'Expected #inicio hero section');
    assert.doesNotMatch(heroMatch[0], /MexicoCoverageMap|heroServiceStrip/, 'Hero must stay free of map widget and extra bottom service box');
    assert.doesNotMatch(heroMatch[0], /32 entidades federativas/i, 'Should remove 32 entidades federativas subline');

    const covIdx = heroMatch[0].indexOf('Cobertura en toda la República Mexicana');
    const h1Idx = heroMatch[0].indexOf('<h1');
    assert.ok(covIdx > -1 && h1Idx > covIdx, 'Coverage indicator should appear directly above hero H1');
    assert.match(heroMatch[0], /coverage-beacon-dot[\s\S]*?Cobertura en toda la República Mexicana/i);
    assert.match(homeSrc, /@keyframes\s+coverage-blink\b/);
    assert.match(heroMatch[0], /preserveAspectRatio="none"/, 'Keep diagonal architectural bottom transition SVG');

    assert.doesNotMatch(homeSrc, /Haz clic en cualquier área para ver qué incluye y abrir su catálogo dedicado\./);
    assert.doesNotMatch(homeSrc, /Un proceso ordenado para pasar de la obligación normativa a la evidencia cerrada\./);
    assert.doesNotMatch(homeSrc, /Datos verificables de trayectoria, sectores atendidos y acompañamiento concreto\./);
    const proposalSrc = fs.readFileSync(path.join(webRoot, 'src/data/proposalData.ts'), 'utf8');
    assert.doesNotMatch(proposalSrc, /Trayectoria, auditorías y proyectos concluidos por confirmar\./);
    assert.doesNotMatch(proposalSrc, /Giros industriales y tipos de operación atendidos por confirmar\./);
    assert.doesNotMatch(proposalSrc, /Esquema de entregables y seguimiento técnico por confirmar\./);

    const closerMatch = homeSrc.match(/<section[^>]*id="contacto"[\s\S]*?<\/section>/);
    assert.ok(closerMatch, 'Expected dedicated #contacto closing section on Home');
    assert.doesNotMatch(closerMatch[0], /\bsw-reveal\b/, '#contacto should not shift vertically via sw-reveal while docking CTA');
    assert.match(closerMatch[0], /Ponte en contacto/);
    assert.match(closerMatch[0], /href="\/contacto\/"/);
    assert.match(closerMatch[0], /SITE\.contact\.phoneDisplay/);
    assert.match(closerMatch[0], /SITE\.contact\.whatsappDisplay/);
    assert.match(closerMatch[0], /SITE\.contact\.email/);
    assert.match(closerMatch[0], /id="homeContactDock"/);
    assert.match(closerMatch[0], /id="homeDockedContact"[\s\S]*?data-docked="true"/);

    assert.match(homeSrc, /id="homeFloatingContact"[\s\S]*?href="\/contacto\/"/);
    assert.match(homeSrc, /\.contact-morph-extra\b/);
    assert.match(homeSrc, /\.home-docked-cta\[data-docked='false'\]/, 'Docked CTA should transition smoothly instead of abrupt swap');
    assert.doesNotMatch(homeSrc, /const animateFlight\s*=/, 'Button should fade/relocate smoothly without cross-screen flight');

    assert.match(homeSrc, /id="homeScrollRail"[\s\S]*?data-visible="false"/);
    assert.match(homeSrc, /rail\.dataset\.visible\s*=\s*String\(!inHero\)/);
  });

  it('keeps work methodology centralized on Home and removes repeated methodology blocks from STPS, Protección Civil, and Gestión Ambiental', () => {
    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    const stpsSrc = fs.readFileSync(path.join(webRoot, 'src/pages/consultoria-stps.astro'), 'utf8');
    const pcSrc = fs.readFileSync(path.join(webRoot, 'src/pages/proteccion-civil.astro'), 'utf8');
    const envSrc = fs.readFileSync(path.join(webRoot, 'src/pages/gestion-ambiental.astro'), 'utf8');

    assert.match(homeSrc, /Cómo trabajamos en tu planta/);
    assert.doesNotMatch(stpsSrc, /De la necesidad al plan de acción|STPS_PILLARS|STPS_DELIVERABLES/);
    assert.doesNotMatch(pcSrc, /Metodología de acompañamiento|PROCESS_STEPS/);
    assert.doesNotMatch(envSrc, /Cómo acompañamos cada gestión|PROCESS_STEPS/);
  });

  it('elevates Home #proceso section with its own dedicated non-repeated photograph, seamless gradient backdrop, and illuminated step transitions', () => {
    const processAsset = path.join(webRoot, 'src/assets/images/proceso-ingenieria-planta.webp');
    assert.ok(fs.existsSync(processAsset), 'Expected dedicated proceso-ingenieria-planta.webp image asset');

    const homeSrc = fs.readFileSync(path.join(webRoot, 'src/pages/index.astro'), 'utf8');
    assert.match(homeSrc, /proceso-ingenieria-planta\.webp/);

    const procesoMatch = homeSrc.match(/<section[^>]*id="proceso"[\s\S]*?<\/section>/);
    assert.ok(procesoMatch, 'Expected #proceso section in index.astro');
    assert.match(procesoMatch[0], /process-stage/);
    assert.match(procesoMatch[0], /process-step/);
    assert.match(procesoMatch[0], /<Image[\s\S]*?src=\{processPlantImg\}/);
    assert.match(procesoMatch[0], /lg:w-\[74%\][^>]*overflow-hidden/);
    const imgWrapperMatch = procesoMatch[0].match(/<div[^>]*lg:w-\[74%\][^>]*>([\s\S]*?)<\/div>/);
    assert.ok(imgWrapperMatch, 'Expected lg:w-[74%] image wrapper inside #proceso');
    assert.doesNotMatch(
      imgWrapperMatch[1],
      /linear-gradient\(/,
      'Gradient overlays must span full #proceso width outside lg:w-[74%] wrapper to prevent tonal cut between Diagnóstico and Alcance claro',
    );
    assert.match(procesoMatch[0], /linear-gradient\(/);
  });
});

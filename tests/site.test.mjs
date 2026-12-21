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

  it('hides unconfirmed phone, email, and WhatsApp channels across UI pages and components', () => {
    const filesToCheck = [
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
      assert.doesNotMatch(content, /wa\.me\//i, `Found unconfirmed WhatsApp link in ${rel}`);
    }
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

  it('contains all 28 real laboratory studies grouped by regulatory authority with focus tags', () => {
    const labSrc = fs.readFileSync(
      path.join(webRoot, 'src/data/laboratory.ts'),
      'utf8',
    );
    const ids = [...labSrc.matchAll(/id:\s*'([^']+)'/g)]
      .map((m) => m[1])
      .filter(
        (id) =>
          !['ALL', 'STPS', 'SEMARNAT', 'CDMX / SEDEMA', 'SSA / Salud'].includes(
            id,
          ),
      );
    assert.equal(ids.length, 28, `Expected 28 studies, found ${ids.length}`);
    assert.equal(new Set(ids).size, 28, 'Duplicate laboratory study ID found');
  });

  it('contains all 36 real training courses across 6 categories', () => {
    const trainingSrc = fs.readFileSync(
      path.join(webRoot, 'src/data/training.ts'),
      'utf8',
    );
    const categories = [...trainingSrc.matchAll(/label:\s*'([^']+)'/g)];
    assert.equal(categories.length, 6);
    const courseLines = trainingSrc
      .split('\n')
      .filter((line) => /^\s{6}'[^']+',?$/.test(line));
    assert.equal(
      courseLines.length,
      36,
      `Expected 36 courses, found ${courseLines.length}`,
    );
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
});

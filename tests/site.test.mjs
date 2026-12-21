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
    assert.match(labSrc, /NOM-011-STPS-2001/);
    assert.match(labSrc, /NOM-085-SEMARNAT-2011/);
    assert.match(labSrc, /NADF-005-AMBT-2006/);
    assert.match(labSrc, /NOM-127-SSA1-2021/);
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
      contact_channel: 'whatsapp',
      contact_placement: 'formulario',
      landing_page: 'laboratorio',
      // Attempted PII injection must be stripped:
      name: 'Juan Perez',
      email: 'juan@empresa.com',
      details: 'Secreto industrial',
      location: 'Toluca',
    });
    assert.deepEqual(result, {
      event: 'contact_intent',
      contact_channel: 'whatsapp',
      contact_placement: 'formulario',
      landing_page: 'laboratorio',
    });
  });

  it('builds WhatsApp quote URL and preserves /contacto.php CSRF+JSON contract', async () => {
    const { buildWhatsAppMessage, buildWhatsAppUrl, submitContactForm } =
      await import('../src/lib/contact.ts');

    const msg = buildWhatsAppMessage({
      name: 'Planta Toluca',
      service: 'Laboratorio Industrial',
      details: 'NOM-011-STPS-2001',
      location: 'Lerma',
    });
    assert.match(msg, /Planta Toluca/);
    assert.match(msg, /NOM-011-STPS-2001/);
    assert.match(msg, /Ubicación: Lerma/);
    assert.ok(
      buildWhatsAppUrl('527227222581', msg).startsWith(
        'https://wa.me/527227222581?text=',
      ),
    );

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
        name: 'Planta Toluca',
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
    assert.equal(body.page, 'consultoria-stps');
    assert.equal(body.website, '');
  });
});

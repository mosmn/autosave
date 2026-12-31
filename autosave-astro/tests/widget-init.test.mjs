import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { after, afterEach, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import { initWidget } from '../src/lib/init-widget.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function createFakeDocument({ readyState = 'interactive', roots = {} } = {}) {
  const listeners = new Map();
  const rootMap = new Map(Object.entries(roots));

  const doc = {
    readyState,
    getElementById(id) {
      return rootMap.get(id) ?? null;
    },
    addEventListener(type, fn, options) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push({ fn, options });
    },
    dispatchEvent(type) {
      const entries = [...(listeners.get(type) ?? [])];
      for (const entry of entries) {
        if (entry.options && typeof entry.options === 'object' && entry.options.once) {
          const list = listeners.get(type);
          const idx = list.indexOf(entry);
          if (idx !== -1) list.splice(idx, 1);
        }
        entry.fn();
      }
    },
    setRoot(id, el) {
      rootMap.set(id, el);
    },
    getListeners(type) {
      return listeners.get(type) ?? [];
    },
  };

  return doc;
}

describe('initWidget unit tests', () => {
  const originalDocument = globalThis.document;

  afterEach(() => {
    if (originalDocument === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = originalDocument;
    }
  });

  it('runs immediately when document.readyState is interactive and does not bind DOMContentLoaded', () => {
    const root = { dataset: {} };
    const doc = createFakeDocument({ readyState: 'interactive', roots: { 'test-widget': root } });
    globalThis.document = doc;

    let calls = 0;
    let initializedInsideSetup = null;
    initWidget('test-widget', (el) => {
      calls += 1;
      initializedInsideSetup = el.dataset.initialized;
    });

    assert.equal(calls, 1);
    assert.equal(initializedInsideSetup, 'true');
    assert.equal(root.dataset.initialized, 'true');
    assert.equal(doc.getListeners('DOMContentLoaded').length, 0);
    assert.equal(doc.getListeners('astro:page-load').length, 1);

    // astro:page-load on the same root must be a no-op
    doc.dispatchEvent('astro:page-load');
    assert.equal(calls, 1);
  });

  it('waits for DOMContentLoaded with { once: true } when document.readyState is loading', () => {
    const root = { dataset: {} };
    const doc = createFakeDocument({ readyState: 'loading', roots: { 'test-widget': root } });
    globalThis.document = doc;

    let calls = 0;
    initWidget('test-widget', () => {
      calls += 1;
    });

    assert.equal(calls, 0);
    const dclListeners = doc.getListeners('DOMContentLoaded');
    assert.equal(dclListeners.length, 1);
    assert.deepEqual(dclListeners[0].options, { once: true });

    doc.dispatchEvent('DOMContentLoaded');
    assert.equal(calls, 1);
    assert.equal(root.dataset.initialized, 'true');
    assert.equal(doc.getListeners('DOMContentLoaded').length, 0);

    // Subsequent astro:page-load on the same root must skip setup
    doc.dispatchEvent('astro:page-load');
    assert.equal(calls, 1);
  });

  it('initializes a newly swapped root on astro:page-load and skips already-initialized roots', () => {
    const firstRoot = { dataset: {} };
    const doc = createFakeDocument({ readyState: 'complete', roots: { 'test-widget': firstRoot } });
    globalThis.document = doc;

    const seenRoots = [];
    initWidget('test-widget', (el) => {
      seenRoots.push(el);
    });

    assert.equal(seenRoots.length, 1);
    assert.equal(seenRoots[0], firstRoot);

    // Swap in a fresh DOM node simulating View Transitions navigation
    const secondRoot = { dataset: {} };
    doc.setRoot('test-widget', secondRoot);
    doc.dispatchEvent('astro:page-load');

    assert.equal(seenRoots.length, 2);
    assert.equal(seenRoots[1], secondRoot);
    assert.equal(secondRoot.dataset.initialized, 'true');

    // Firing astro:page-load again on the second root must be a no-op
    doc.dispatchEvent('astro:page-load');
    assert.equal(seenRoots.length, 2);
  });

  it('safely skips when the target root element is absent', () => {
    const doc = createFakeDocument({ readyState: 'interactive', roots: {} });
    globalThis.document = doc;

    let calls = 0;
    initWidget('missing-widget', () => {
      calls += 1;
    });

    doc.dispatchEvent('astro:page-load');
    assert.equal(calls, 0);
  });
});

function findChromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  return null;
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(rootDir, urlPath);

      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
        filePath = `${filePath}.html`;
      }

      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function launchChrome(chromeBin) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      chromeBin,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--disable-dev-shm-usage',
        '--remote-debugging-port=0',
        'about:blank',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    );

    let stderr = '';
    const onData = (chunk) => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        proc.stderr.off('data', onData);
        resolve({ proc, wsUrl: match[1] });
      }
    };

    proc.stderr.on('data', onData);
    proc.on('error', reject);
    proc.on('exit', (code) => {
      if (!stderr.includes('DevTools listening on')) {
        reject(new Error(`Chrome exited prematurely (${code}): ${stderr}`));
      }
    });
  });
}

class CDPClient {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.eventListeners = new Map();

    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.id) {
        const p = this.pending.get(msg.id);
        if (p) {
          this.pending.delete(msg.id);
          if (msg.error) p.reject(new Error(msg.error.message));
          else p.resolve(msg.result);
        }
      } else if (msg.method) {
        const fns = this.eventListeners.get(msg.method) ?? [];
        for (const fn of [...fns]) fn(msg.params);
      }
    });
  }

  static async connect(wsUrl) {
    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve, { once: true });
      ws.addEventListener('error', reject, { once: true });
    });
    return new CDPClient(ws);
  }

  send(method, params = {}, sessionId) {
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }

  waitForEvent(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        off();
        reject(new Error(`Timed out waiting for CDP event ${method}`));
      }, timeoutMs);

      const handler = (params) => {
        clearTimeout(timer);
        off();
        resolve(params);
      };

      const off = () => {
        const list = this.eventListeners.get(method) ?? [];
        const idx = list.indexOf(handler);
        if (idx !== -1) list.splice(idx, 1);
      };

      if (!this.eventListeners.has(method)) this.eventListeners.set(method, []);
      this.eventListeners.get(method).push(handler);
    });
  }

  close() {
    this.ws.close();
  }
}

const AUDIT_INIT_SCRIPT = `(() => {
  window.__audit = {
    jsonParseCount: 0,
    listeners: {},
    invocations: {},
  };

  const origParse = JSON.parse;
  JSON.parse = function (...args) {
    window.__audit.jsonParseCount += 1;
    return origParse.apply(this, args);
  };

  const origAdd = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    let key = null;
    if (this instanceof Element) {
      if (this.id) {
        key = '#' + this.id + ':' + type;
      } else if (this.classList.contains('diag-symptom-btn')) {
        key = '.diag-symptom-btn[' + (this.getAttribute('data-symptom-id') || '') + ']:' + type;
      }
    }

    if (key && typeof listener === 'function') {
      window.__audit.listeners[key] = (window.__audit.listeners[key] || 0) + 1;
      const wrapped = function (...args) {
        window.__audit.invocations[key] = (window.__audit.invocations[key] || 0) + 1;
        return listener.apply(this, args);
      };
      return origAdd.call(this, type, wrapped, options);
    }

    return origAdd.call(this, type, listener, options);
  };
})();`;

describe('Headless Chromium widget initialization regression tests (dist/)', () => {
  let server;
  let baseUrl;
  let chromeProc;
  let cdp;

  before(async () => {
    assert.ok(
      fs.existsSync(path.join(distDir, 'index.html')),
      'dist/ must be built before running E2E regression tests (run `pnpm build`)',
    );

    const chromeBin = findChromeBinary();
    assert.ok(chromeBin, 'Headless Chrome/Chromium binary is required for E2E regression tests');

    ({ server, baseUrl } = await startStaticServer(distDir));
    const launched = await launchChrome(chromeBin);
    chromeProc = launched.proc;
    cdp = await CDPClient.connect(launched.wsUrl);
  });

  after(async () => {
    if (cdp) cdp.close();
    if (chromeProc) chromeProc.kill('SIGKILL');
    if (server) await new Promise((resolve) => server.close(resolve));
  });

  async function withPage(route, fn) {
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    try {
      await cdp.send('Page.enable', {}, sessionId);
      await cdp.send('Network.enable', {}, sessionId);
      await cdp.send('Network.setBlockedURLs', { urls: ['https://*'] }, sessionId);
      await cdp.send('Runtime.enable', {}, sessionId);
      await cdp.send(
        'Page.addScriptToEvaluateOnNewDocument',
        { source: AUDIT_INIT_SCRIPT },
        sessionId,
      );

      const loaded = cdp.waitForEvent('Page.loadEventFired');
      await cdp.send('Page.navigate', { url: `${baseUrl}${route}` }, sessionId);
      await loaded;

      const evaluate = async (expression) => {
        const res = await cdp.send(
          'Runtime.evaluate',
          { expression, returnByValue: true, awaitPromise: true },
          sessionId,
        );
        if (res.exceptionDetails) {
          throw new Error(res.exceptionDetails.text || 'Evaluation failed');
        }
        return res.result.value;
      };

      return await fn(evaluate);
    } finally {
      await cdp.send('Target.closeTarget', { targetId });
    }
  }

  it('initializes FreonCalculatorWidget once on /tools/freon-capacity/ with 14 brand options and 1 handler per control', async () => {
    await withPage('/tools/freon-capacity/', async (evaluate) => {
      const initial = await evaluate(`(() => {
        const root = document.getElementById('freon-calculator-widget');
        const brand = document.getElementById('calc-brand');
        const options = Array.from(brand.options).map((o) => o.value);
        const nonEmpty = options.filter(Boolean);
        return {
          initialized: root?.dataset.initialized,
          jsonParseCount: window.__audit.jsonParseCount,
          optionCount: options.length,
          uniqueBrandCount: new Set(nonEmpty).size,
          nonEmptyCount: nonEmpty.length,
          listeners: window.__audit.listeners,
        };
      })()`);

      assert.equal(initial.initialized, 'true');
      assert.equal(initial.jsonParseCount, 1);
      assert.equal(initial.optionCount, 14);
      assert.equal(initial.nonEmptyCount, 13);
      assert.equal(initial.uniqueBrandCount, 13);
      assert.equal(initial.listeners['#calc-brand:change'], 1);
      assert.equal(initial.listeners['#calc-model:change'], 1);
      assert.equal(initial.listeners['#calc-year:change'], 1);

      const afterInteraction = await evaluate(`(() => {
        const brand = document.getElementById('calc-brand');
        const model = document.getElementById('calc-model');
        const year = document.getElementById('calc-year');
        const results = document.getElementById('calc-results');

        brand.value = 'toyota';
        brand.dispatchEvent(new Event('change'));

        model.value = 'camry';
        model.dispatchEvent(new Event('change'));

        year.dispatchEvent(new Event('change'));

        // Simulate Astro View Transitions astro:page-load on already-initialized root
        document.dispatchEvent(new Event('astro:page-load'));

        return {
          invocations: window.__audit.invocations,
          jsonParseCount: window.__audit.jsonParseCount,
          optionCountAfterPageLoad: brand.options.length,
          resultsHidden: results.classList.contains('hidden'),
          freonGrams: document.getElementById('res-freon-grams')?.textContent,
        };
      })()`);

      assert.equal(afterInteraction.invocations['#calc-brand:change'], 1);
      assert.equal(afterInteraction.invocations['#calc-model:change'], 1);
      assert.equal(afterInteraction.invocations['#calc-year:change'], 1);
      assert.equal(afterInteraction.jsonParseCount, 1);
      assert.equal(afterInteraction.optionCountAfterPageLoad, 14);
      assert.equal(afterInteraction.resultsHidden, false);
      assert.match(afterInteraction.freonGrams, /^\d+$/);
    });
  });

  it('auto-selects initialBrand and initialModel once on /en/tools/freon-capacity/toyota/camry/', async () => {
    await withPage('/en/tools/freon-capacity/toyota/camry/', async (evaluate) => {
      const state = await evaluate(`(() => {
        const root = document.getElementById('freon-calculator-widget');
        const brand = document.getElementById('calc-brand');
        const model = document.getElementById('calc-model');
        const results = document.getElementById('calc-results');
        const nonEmpty = Array.from(brand.options).map((o) => o.value).filter(Boolean);
        return {
          initialized: root?.dataset.initialized,
          jsonParseCount: window.__audit.jsonParseCount,
          optionCount: brand.options.length,
          uniqueBrandCount: new Set(nonEmpty).size,
          brandValue: brand.value,
          modelValue: model.value,
          resultsHidden: results.classList.contains('hidden'),
          freonGrams: document.getElementById('res-freon-grams')?.textContent,
          listeners: window.__audit.listeners,
        };
      })()`);

      assert.equal(state.initialized, 'true');
      assert.equal(state.jsonParseCount, 1);
      assert.equal(state.optionCount, 14);
      assert.equal(state.uniqueBrandCount, 13);
      assert.equal(state.brandValue, 'toyota');
      assert.equal(state.modelValue, 'camry');
      assert.equal(state.resultsHidden, false);
      assert.match(state.freonGrams, /^\d+$/);
      assert.equal(state.listeners['#calc-brand:change'], 1);
      assert.equal(state.listeners['#calc-model:change'], 1);
      assert.equal(state.listeners['#calc-year:change'], 1);
    });
  });

  for (const route of ['/tools/ac-diagnostic/', '/en/tools/ac-diagnostic/']) {
    it(`initializes ACDiagnosticWizard once on ${route} with 1 click listener per symptom button`, async () => {
      await withPage(route, async (evaluate) => {
        const result = await evaluate(`(() => {
          const root = document.getElementById('ac-diagnostic-wizard');
          const buttons = Array.from(root.querySelectorAll('.diag-symptom-btn'));
          const listenerCounts = buttons.map((btn) => {
            const key = '.diag-symptom-btn[' + btn.getAttribute('data-symptom-id') + ']:click';
            return window.__audit.listeners[key] || 0;
          });

          const firstKey = '.diag-symptom-btn[' + buttons[0].getAttribute('data-symptom-id') + ']:click';
          buttons[0].click();
          document.dispatchEvent(new Event('astro:page-load'));

          return {
            initialized: root?.dataset.initialized,
            jsonParseCount: window.__audit.jsonParseCount,
            buttonCount: buttons.length,
            listenerCounts,
            firstClickInvocations: window.__audit.invocations[firstKey] || 0,
            step2Hidden: document.getElementById('diag-step-2')?.classList.contains('hidden'),
          };
        })()`);

        assert.equal(result.initialized, 'true');
        assert.equal(result.jsonParseCount, 1);
        assert.equal(result.buttonCount, 6);
        assert.deepEqual(result.listenerCounts, [1, 1, 1, 1, 1, 1]);
        assert.equal(result.firstClickInvocations, 1);
        assert.equal(result.step2Hidden, false);
      });
    });
  }

  for (const route of ['/tools/repair-cost-calculator/', '/en/tools/repair-cost-calculator/']) {
    it(`initializes RepairCostCalculatorWidget once on ${route} with 2 JSON.parse calls and 1 listener per select`, async () => {
      await withPage(route, async (evaluate) => {
        const result = await evaluate(`(() => {
          const root = document.getElementById('repair-cost-widget');
          const veh = document.getElementById('calc-veh-tier');
          const job = document.getElementById('calc-job');
          const parts = document.getElementById('calc-parts-tier');

          veh.selectedIndex = Math.min(1, veh.options.length - 1);
          veh.dispatchEvent(new Event('change'));

          job.selectedIndex = Math.min(1, job.options.length - 1);
          job.dispatchEvent(new Event('change'));

          parts.selectedIndex = Math.min(1, parts.options.length - 1);
          parts.dispatchEvent(new Event('change'));

          document.dispatchEvent(new Event('astro:page-load'));

          return {
            initialized: root?.dataset.initialized,
            jsonParseCount: window.__audit.jsonParseCount,
            listeners: window.__audit.listeners,
            invocations: window.__audit.invocations,
            totalRange: document.getElementById('price-total-range')?.textContent,
          };
        })()`);

        assert.equal(result.initialized, 'true');
        assert.equal(result.jsonParseCount, 2);
        assert.equal(result.listeners['#calc-veh-tier:change'], 1);
        assert.equal(result.listeners['#calc-job:change'], 1);
        assert.equal(result.listeners['#calc-parts-tier:change'], 1);
        assert.equal(result.invocations['#calc-veh-tier:change'], 1);
        assert.equal(result.invocations['#calc-job:change'], 1);
        assert.equal(result.invocations['#calc-parts-tier:change'], 1);
        assert.match(result.totalRange, /\d+\s*-\s*\d+/);
      });
    });
  }
});

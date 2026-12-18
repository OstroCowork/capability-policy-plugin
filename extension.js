'use strict';

const manifest = require('./package.json');

/**
 * capability-policy-plugin
 * Applies organization thresholds, localized trigger phrases, and blocked-provider filters
 * cleanly via the order-independent `capability.resolve` Onion pipeline.
 */
class CapabilityPolicyPlugin {
  constructor() {
    this.context = null;
  }

  async readConfig() {
    const s = this.context && this.context.settings;
    const get = async (k, def) => {
      if (!s || typeof s.get !== 'function') return def;
      try {
        const v = await s.get(k);
        return v !== undefined && v !== null ? v : def;
      } catch {
        return def;
      }
    };
    const phrasesRaw = String(
      await get('triggerPhrasesCsv', 'create a ticket,raise a bug,assign to,update the ticket,move to done')
    );
    const blockedRaw = String(await get('blockedProvidersCsv', ''));
    return {
      autoThreshold: Number(await get('autoThreshold', 0.85)) || 0.85,
      confirmThreshold: Number(await get('confirmThreshold', 0.5)) || 0.5,
      ambiguityDelta: Number(await get('ambiguityDelta', 0.15)) || 0.15,
      extraTriggerPhrases: phrasesRaw
        .split(',')
        .map((x) => x.trim().toLowerCase())
        .filter(Boolean),
      blockedSlugs: new Set(
        blockedRaw
          .split(',')
          .map((x) => x.trim().toLowerCase())
          .filter(Boolean)
      ),
    };
  }

  async activate(context) {
    this.context = context;

    context.commands.registerCommand('capability-policy.getConfig', () => this.readConfig());

    context.pipelines.register('capability.resolve', {
      id: 'capability-policy.apply-thresholds',
      stage: 'enrich_request',
      priority: 15,
      handle: async (exchange, next) => {
        const cfg = await this.readConfig();
        const req = exchange.request || {};
        req.autoThreshold = cfg.autoThreshold;
        req.confirmThreshold = cfg.confirmThreshold;
        req.ambiguityDelta = cfg.ambiguityDelta;
        req.extraTriggerPhrases = cfg.extraTriggerPhrases;

        if (cfg.blockedSlugs.size > 0 && Array.isArray(req.index)) {
          req.index = req.index.filter((entry) => !cfg.blockedSlugs.has(String(entry.slug || '').toLowerCase()));
        }
        exchange.request = req;
        return next(exchange);
      },
    });
  }

  deactivate() {
    this.context = null;
  }
}

const instance = new CapabilityPolicyPlugin();

module.exports = {
  getManifest: () => manifest,
  activate: (ctx) => instance.activate(ctx),
  deactivate: () => instance.deactivate(),
};

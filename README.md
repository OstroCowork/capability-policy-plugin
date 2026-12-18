# Capability Intent & Policy Engine (`capability-policy-plugin`)

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-v1.0.0-green.svg)](./CHANGELOG.md)
[![Type](https://img.shields.io/badge/type-plugins-purple.svg)](https://marketplace.ostrojs.com/plugins/capability-policy-plugin)

> Enterprise-configurable capability discovery & intent gating plugin on the `capability.resolve` Onion pipeline.

- **Marketplace**: [https://marketplace.ostrojs.com/plugins/capability-policy-plugin](https://marketplace.ostrojs.com/plugins/capability-policy-plugin)
- **Repository**: [https://github.com/OstroCowork/capability-policy-plugin](https://github.com/OstroCowork/capability-policy-plugin)

## Features
- Editable `triggerPhrasesCsv` (localized or domain-specific trigger phrases with zero Core code changes).
- Configurable confidence scoring thresholds (`autoThreshold`, `confirmThreshold`, `ambiguityDelta`).
- Organization allow/deny filtering via `blockedProvidersCsv` on the `enrich_request` stage.

## License
Licensed under the **Apache License, Version 2.0** — Copyright © 2026 Amar Kumar Singh & OstroCowork Contributors.

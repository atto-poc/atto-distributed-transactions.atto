# Durable state model

Run `node formal/durable-state.mjs`. Local result: `{"states":138,"edges":360,"ambiguous":40,"mutations":["decision lost","reply before durable decision"]}`.

Two participants, one transaction; durable vote/decision/apply modeled as atomic transitions, replies volatile. No real WAL, network, coordinator consensus or nonblocking progress.

This is a bounded host model, not a compiled-guest refinement or production implementation.

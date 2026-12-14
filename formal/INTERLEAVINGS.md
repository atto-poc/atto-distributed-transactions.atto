# Explore two participant durable decisions and lost acknowledgements

Two participants, abstract durable prepare votes and coordinator decision, per-participant idempotent effect. Coordinator crash loses only volatile online state. Messages may be withheld or replayed. No actual durable I/O or asynchronous consensus/liveness guarantee.

Run `node formal/interleavings.mjs`. Baseline must pass and all explicitly weakened rules must produce the expected violation. Executable host model only.

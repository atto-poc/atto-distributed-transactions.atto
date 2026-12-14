# Explore durable transaction identity binding and conflicting replay

One durable transaction identifier, two distinct payload identities, commit/abort outcomes, crash/restart, volatile replies and delayed retries. An identifier is never recycled within the model. Journal binding and decision writes are abstract atomic durability operations. No distributed participant or storage qualification.

Run `node formal/async-transition.mjs`. Baseline must pass, non-vacuity counters must be nonzero, and each deliberately unsafe mutation must produce its expected violation. This is an executable finite host model; native runtime refinement is separate.

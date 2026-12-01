# atto-distributed-transactions.atto

Two-phase commit with durable coordinator decisions and participant recovery.

## Proof of concept

Restart the coordinator at a commit boundary and verify participants agree.

## Status

This repository currently documents the proposed scope.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

This is proposed work, not new verification evidence. Preserve existing holds and acceptance gates.

**First executable demonstration:** Interrupt a two-partition transfer before and after commit decision.

### Architecture
- coordinator
- participants
- durable decision log
- recovery worker

Keep state in explicit owners; use typed operations and bounded queues, with deterministic fixtures before real I/O.

### Milestones
1. Define state, operations, errors and a reference oracle; create an Atto package and runnable entry point if absent.
2. Implement the listed components and compare the demo with the oracle.
3. Add applicable actor isolation, cancellation, resource limits, and negative cases for invalid input, overload and duplicates.
4. Add applicable persistence and transport; test interruption, recovery, and deterministic replay.
5. Check the invariant below via property tests and bounded model checking/SMT where practical; document assumptions and counterexamples.
6. Qualify real guest execution and benchmark fixed workloads (throughput, p50/p95/p99 latency, peak memory, allocations).

### Acceptance criteria
- No conflicting terminal decisions; atomicity within declared failure model.
- Distinguish planned, implemented, and executed behavior; do not claim production readiness.
- Qualify applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS separately; AOT and zero-guest-GC where supported. Record source/compiler SHA, command, runner and outcome; zero-step CI is NOT_EXECUTED and host-only tests do not certify guests.
- Keep negative tests, formal assumptions and reproducible fixtures. Report compiler/runtime/library gaps upstream.

Suggested layout: `src/` domain and adapters; `tests/` fixtures; `formal/` models; `bench/` workloads; `docs/` evidence. See [Atto specification](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

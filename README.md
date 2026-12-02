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

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Components and ownership
Coordinator journal, participant state, transaction IDs, recovery worker. Define typed operations and explicit error outcomes; state mutation belongs to a single identified owner.

### Algorithm and milestones
Implement two-phase commit with durable prepare and decision records; lock or stage participant writes; retry decisions idempotently; acknowledge only after specified durability. Expose blocking under unavailable coordinator.

### Executable acceptance workload
Transfer between two shards, crash after prepare and after decision, recover and verify no partial transfer; simulate abort and duplicate messages.

### Formal obligations
Model atomicity and conservation across crashes/retries; distinguish 2PC blocking from safety. Document model bounds, assumptions and counterexamples; distinguish model evidence from implementation evidence.

### Benchmark
Commit latency, lock hold time and recovery duration. Record workload, source/compiler SHAs, runner, raw measurements and allocation/peak-memory data.

### Delivery gates
- Deterministic Atto fixture, independent oracle and negative tests.
- Real guest integration, bounded resource tests and failure injection.
- Formal checks and separate applicable backend qualification; AOT and zero-guest-GC require measured evidence. Host-only and zero-step CI do not certify guest execution.
<!-- /atto-poc-implementation-v2 -->

## Executable decision foundation (qualification pending)

Bounded two-participant coordinator decision function, 108 state/input combinations and four SMT obligations. Assumes votes are trusted and already recorded. No network, durable prepare/decision, recovery or distributed atomicity claim.

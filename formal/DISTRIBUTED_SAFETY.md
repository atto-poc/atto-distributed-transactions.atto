# Distributed safety obligations

Two participants, immutable durable decisions and participant effects. Crash discards only volatile reply; atomic durable transitions assumed. No consensus, persistent I/O or liveness proof.

Run `z3 formal/distributed-safety.smt2`. Expected results: unsat, unsat, unsat, sat, sat. UNSAT excludes invariant violations under the stated assumptions; SAT checks are positive or weakened-rule witnesses. This is not a compiler refinement proof.

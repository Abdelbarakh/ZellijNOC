# Architecture — ZellijNOC

Inspect measured TCP reachability, latency and availability; import local probe evidence.

```mermaid
flowchart LR
 U[User] --> W[Browser UI]
 U --> C[Node CLI]
 W --> V[Validated input]
 C --> V
 V --> E[Deterministic engine]
 E --> R[Evidence and results]
```

## Decisions
A shared ES module avoids browser/CLI algorithm drift. Static Pages hosts only application assets, never user data. Runtime dependencies are intentionally absent in v0.1.0.

## Limits
Browser uses labeled sample or imported measurements. Local CLI probes loopback TCP only; no SNMP/ICMP or remote fleet collector.

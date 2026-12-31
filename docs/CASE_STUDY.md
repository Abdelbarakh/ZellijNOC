# Engineering case study — ZellijNOC

## Problem
Inspect measured TCP reachability, latency and availability; import local probe evidence.

## Implementation
Shared Node/browser engine, input validation, evidence table, responsive UI, automated contract and regression checks.

## Reproduce
`npm ci && npm run build && npm test`; see [architecture](ARCHITECTURE.md) and [runbook](RUNBOOK.md).

## Evidence and limits
Local: four Node tests passed, including functional and invalid-input cases; Chromium passed four viewport/theme combinations × 11 locales. See the linked Actions run for independent CI status; no benchmark or production claim is made. Browser uses labeled sample or imported measurements. Local CLI probes loopback TCP only; no SNMP/ICMP or remote fleet collector.

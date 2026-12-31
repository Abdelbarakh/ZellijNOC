# Runbook

Node 24; `npm ci`, `npm run build`, `npm test`. Launch browser with `python -m http.server 8080 --bind 127.0.0.1 --directory web`.

Run CLI: `node app/cli.mjs fixtures/sample.json`. Invalid input exits 2. Reset restores the synthetic fixture; import never transmits data.

Browser uses labeled sample or imported measurements. Local CLI probes loopback TCP only; no SNMP/ICMP or remote fleet collector.

## Actual local TCP evidence

```bash
node app/probe.mjs --self-test > evidence.json
node app/cli.mjs evidence.json
```
The self-test opens and closes an ephemeral loopback listener and tests both states. For an existing local service use `node app/probe.mjs 8080 5`. Import the generated JSON in the browser.

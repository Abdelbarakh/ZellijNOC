<div align="center">
<img src="assets/logo.svg" width="100" alt="ZellijNOC logo">
<h1>ZellijNOC</h1>
<p>Inspect measured TCP reachability, latency and availability; import local probe evidence.</p>
<p>Independent engineering lab · Zellij Studio · Abdelbarakh</p>
<p><a href="https://abdelbarakh.github.io/ZellijNOC/">Live application</a> · <a href="https://abdelbarakh.github.io/case-studies/zellijnoc/">Engineering case study</a></p>
<a href="https://github.com/Abdelbarakh/ZellijNOC/actions/workflows/ci.yml"><img alt="Engineering quality" src="https://github.com/Abdelbarakh/ZellijNOC/actions/workflows/ci.yml/badge.svg"></a>
<img alt="Apache-2.0" src="https://img.shields.io/badge/license-Apache--2.0-blue">
</div>

[Engineering quality](https://github.com/Abdelbarakh/ZellijNOC/actions) · [Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Case study](docs/CASE_STUDY.md) · [Runbook](docs/RUNBOOK.md) · [License](LICENSE)

## Application
![Actual browser capture of synthetic sample](assets/preview.png)

Inspect measured TCP reachability, latency and availability; import local probe evidence. The same engine runs in Node.js and the browser. 11-language navigation and Arabic RTL, responsive desktop/mobile layouts, light/dark mode. Technical labels and descriptions remain English.

## Quick install
| Platform | Runtime |
|---|---|
| Web · Android · iOS | Responsive website |
| Windows · Linux · macOS | Node.js CLI or browser |
No native mobile package or store release is claimed.

```bash
npm ci
npm run build
npm test
node app/cli.mjs fixtures/sample.json
python -m http.server 8080 --bind 127.0.0.1 --directory web
```

Open http://localhost:8080/. 

## Architecture
```mermaid
flowchart LR
 A[Browser or CLI] --> B[Validate input]
 B --> C[Analysis engine]
 C --> D[Result and evidence]
```

## CI/CD flow
```mermaid
flowchart LR
 A[Commit] --> B[Node dependency install]
 B --> C[Syntax and unit tests]
 C --> D[Chromium desktop and mobile]
 D --> E[Studio Pages deployment]
```

## Verified results and limitations
Local Node.js 24: 4/4 tests passed; npm ci and build passed. Chromium verified 4 viewport/theme combinations × 11 navigation locales, import, reset, invalid data and theme. Inspect Actions for independent CI results. Browser uses labeled sample or imported measurements. Local CLI probes loopback TCP only; no SNMP/ICMP or remote fleet collector.


## Actual local TCP evidence

```bash
node app/probe.mjs --self-test > evidence.json
node app/cli.mjs evidence.json
```
The self-test opens and closes an ephemeral loopback listener and tests both states. For an existing local service use `node app/probe.mjs 8080 5`. Import the generated JSON in the browser.

## License
Apache-2.0. See LICENSE. All committed fixtures are synthetic.

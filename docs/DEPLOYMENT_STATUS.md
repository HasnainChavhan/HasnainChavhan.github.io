# Portfolio deployment and verification map

StockRelay uses open bike-share data. Other hosted examples use sample data or accept user-provided inputs. Verification covers the listed workflows.

## Hosted applications

| Project | Deployment | Verified workflow |
| --- | --- | --- |
| [StockRelay](https://github.com/HasnainChavhan/stockrelay) | [Oslo planning desk](https://stockrelay-oslo.onrender.com/) | Checked the GBFS feed, a September 2025 replay and a constrained plan of 54 bikes compared with 49 using nearest first. Proposals only. |
| [LedgerBridge](https://github.com/HasnainChavhan/ledgerbridge) | [Live sandbox](https://ledgerbridge-byz1.onrender.com/) | 24 ledger rows, 25 settlement rows; 20 matched groups, 5 exceptions; multi-currency totals; evidence validation, dispute closure and four verified audit events. [23 tests and Docker smoke CI](https://github.com/HasnainChavhan/ledgerbridge/actions/runs/50587451262) passed. |
| [AegisML](https://github.com/HasnainChavhan/aegisml) | [Live workspace](https://aegisml-churn.onrender.com/) | Trained XGBoost inference, API health and held-out synthetic metrics |
| [Kira Document Evidence](https://github.com/HasnainChavhan/kira-document-evidence) | [Live workspace](https://kira-document-evidence.onrender.com/) | Extractive evidence retrieval from fictional text, with source labels |
| [Kira Speech Studio](https://github.com/HasnainChavhan/kira-speech-studio) | [Live workspace](https://kira-multilingual-tts.onrender.com/) | Marathi neural MP3 generation, browser audio and download control |
| [PulseETL](https://github.com/HasnainChavhan/pulse-etl) | [Live workspace](https://pulse-etl-workspace.onrender.com/) | Actual normalization, validation and deduplication; 4 received / 2 accepted / 1 rejected / 1 duplicate |
| [CodeLens BI](https://github.com/HasnainChavhan/codelens-bi) | [Live workspace](https://codelens-bi.onrender.com/) | SQL-backed charts and category selection: 3,288 completed fictional orders reduced to 642 Books orders |
| [Catalyst IDE](https://github.com/HasnainChavhan/catalyst-ide) | [Live static workspace](https://catalyst-ide.onrender.com/) | Actual syntax parsing: valid sample reports two functions; malformed JavaScript returns a syntax error. [Eight tests, npm audit and build](https://github.com/HasnainChavhan/catalyst-ide/actions/runs/50587231146) passed. Local browser checks covered backup export, restoration and persistence. |
| [LeadForge](https://github.com/HasnainChavhan/leadforge) | [Live browser-only app](https://hasnainchavhan.github.io/apps/leadforge/) | Sample dataset search, custom import and filtering |

The six Render web services and one Render static site use free hosting. Web services may spin down, share usage limits, and take time to wake. Data is fictional or supplied by the visitor; never upload sensitive content.

## Other project repositories

| Project | Status | Next integration milestone |
| --- | --- | --- |
| [NexusRAG](https://github.com/HasnainChavhan/nexusrag) | Hardened local service, CI and Docker build passed | Authenticated per-user document isolation and hosted model capacity |
| [CodeAtlas](https://github.com/HasnainChavhan/codeatlas) | Source + scoped browser concept demo | Credential handling, repository access controls and integration tests |
| [ParkSight](https://github.com/HasnainChavhan/parksight) | Source + parking concept demo | Camera/model validation, database isolation and operational tests |
| [Distro Orchestra](https://github.com/HasnainChavhan/distro-orchestra) | Source | Distributed deployment and failure-mode testing |
| [AegisRisk](https://github.com/HasnainChavhan/aegisrisk) | Source | Independent security, fairness and real-data validation; not a lending decision service |
| [ParkSmart Pro](https://github.com/HasnainChavhan/parksmart-pro) | Source + parking concept demo | Authenticated reservation persistence and concurrency testing |
| [Kira Local](https://github.com/HasnainChavhan/kira-local) | Source + retrieval concept demo | Clean reproducible package and data/privacy review |
| [Kira Routine](https://github.com/HasnainChavhan/kira-routine) | Auth/session and database policy changes, CI passed | Test hosted Supabase policies and reliable scheduling; not a clinical or emergency notification service |
| [Sentinel Audit](https://github.com/HasnainChavhan/sentinel-audit) | Source | Authorized-only local test infrastructure; not an open public scanner |
| [AlgoLab](https://github.com/HasnainChavhan/algolab) | Testable practice repository, CI passed | Continue expanding deterministic regression coverage; no server needed |

The [interactive lab](https://hasnainchavhan.github.io/lab.html) holds eight browser-only concept implementations. They do not represent full deployments of the corresponding repositories. Upstream forks and private repositories are outside the public portfolio.

## Production-readiness criteria

Before handling real customer data or operating as a commercial service, validate authentication and authorization, data isolation and retention, rate limits, dependency/security scanning, load and recovery testing, monitoring and alerting, backup/restore, operating cost and service-level objectives. The hosting demonstrations verify core workflows rather than claim that all of these requirements are complete.

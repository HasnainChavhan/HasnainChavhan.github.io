# Portfolio deployment and verification map

This is an engineering portfolio: hosted demos are purpose-built, bounded, fictional-data workspaces rather than customer production systems. All links below were inspected against actual hosted workflows.

## Hosted applications

| Project | Deployment | Verified workflow |
| --- | --- | --- |
| [AegisML](https://github.com/HasnainChavhan/customer-churn-mlops) | [Live workspace](https://aegisml-churn.onrender.com/) | Trained XGBoost inference, API health and held-out synthetic metrics |
| [Kira Document Evidence](https://github.com/HasnainChavhan/Gemini-Powered-Document-Question-Answering-System) | [Live workspace](https://kira-document-evidence.onrender.com/) | Extractive evidence retrieval from fictional text, with source labels |
| [Kira Speech Studio](https://github.com/HasnainChavhan/Multilingual-Text-To-Speech) | [Live workspace](https://kira-multilingual-tts.onrender.com/) | Marathi neural MP3 generation, browser audio and download control |
| [PulseETL](https://github.com/HasnainChavhan/pulse-etl) | [Live workspace](https://pulse-etl-workspace.onrender.com/) | Actual normalization, validation and deduplication; 4 received / 2 accepted / 1 rejected / 1 duplicate |
| [LeadForge](https://github.com/HasnainChavhan/leadforge-ai) | [Live browser-only app](https://hasnainchavhan.github.io/apps/leadforge/) | Sample dataset search, custom import and filtering |

The four Render services are on free instances and may spin down, share usage limits, and take time to wake. Data is fictional or supplied by the visitor; never upload sensitive content.

## Other project repositories

| Project | Status | Next integration milestone |
| --- | --- | --- |
| [NeuroAgent](https://github.com/HasnainChavhan/neuro-agent) | Hardened local service, CI and Docker build passed | Authenticated per-user document isolation and hosted model capacity |
| [Code Analysis Engine](https://github.com/HasnainChavhan/Code-Analysis-and-Documentation-Engine) | Source + scoped browser concept demo | Credential handling, repository access controls and integration tests |
| [Smart Parking](https://github.com/HasnainChavhan/Smart-Parking-System) | Source + parking concept demo | Camera/model validation, database isolation and operational tests |
| [Catalyst IDE](https://github.com/HasnainChavhan/Catalyst-IDE-The-Ultimate) | Source + workspace concept demo | Isolated execution environment, code execution controls and CI |
| [CodeLens BI](https://github.com/HasnainChavhan/codelens) | Source + scoped data concept demo | Verify pipeline, BI connections and dataset rights |
| [Distro Orchestra](https://github.com/HasnainChavhan/distro-orchestra) | Source | Distributed deployment and failure-mode testing |
| [Secure Audit](https://github.com/HasnainChavhan/secure-audit) | Source | Independent security, fairness and real-data validation; not a lending decision service |
| [ParkSmart Pro](https://github.com/HasnainChavhan/smart-parking-system-Booking) | Source + parking concept demo | Authenticated reservation persistence and concurrency testing |
| [Local Document QA](https://github.com/HasnainChavhan/AI-Enabled-Document-Questions-Answering-System-main) | Source + retrieval concept demo | Clean reproducible package and data/privacy review |
| [Kira Reminders](https://github.com/HasnainChavhan/Voice-Enabled-Health-Remainder) | Auth/session and database policy changes, CI passed | Test hosted Supabase policies and reliable scheduling; not a clinical or emergency notification service |
| [Security Assessment Toolkit](https://github.com/HasnainChavhan/Distributed-Backend-Orchestration-Platform) | Source | Authorized-only local test infrastructure; not an open public scanner |
| [Algorithms in Python](https://github.com/HasnainChavhan/leetcode-solutions) | Testable practice repository, CI passed | Continue expanding deterministic regression coverage; no server needed |

The [interactive lab](https://hasnainchavhan.github.io/lab.html) holds eight browser-only concept implementations. They do not represent full deployments of the corresponding repositories. Upstream forks and private repositories are outside the public portfolio.

## Production-readiness criteria

Before handling real customer data or operating as a commercial service, validate authentication and authorization, data isolation and retention, rate limits, dependency/security scanning, load and recovery testing, monitoring and alerting, backup/restore, operating cost and service-level objectives. The hosting demonstrations verify core workflows rather than claim that all of these requirements are complete.

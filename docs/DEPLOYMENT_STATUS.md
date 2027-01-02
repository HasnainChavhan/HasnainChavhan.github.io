# Portfolio deployment and verification map

The directory pairs existing hosted apps with focused [browser tools](../tools/) built in this repository. A browser tool is a separate implementation of one workflow, not a deployment of the entire related backend. The original LedgerBridge, AegisML and CodeLens servers below remain available for sample exploration. Free Render instances can sleep or reach quotas.

## Hosted applications

| Project | Deployment | Previously checked workflow |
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


## Browser workspaces

| Related repository | Launch | Workflow |
| --- | --- | --- |
| [LedgerBridge](https://github.com/HasnainChavhan/ledgerbridge) | [Reconcile payouts](https://hasnainchavhan.github.io/tools/ledgerbridge/) | Compare two CSV files by payment reference and currency. Export differences for review. |
| [AegisML](https://github.com/HasnainChavhan/aegisml) | [Evaluate churn alerts](https://hasnainchavhan.github.io/tools/aegisml/) | Measure how a change in threshold affects missed churn and the size of a review queue. |
| [CodeLens BI](https://github.com/HasnainChavhan/codelens-bi) | [Explore retail sales](https://hasnainchavhan.github.io/tools/codelens-bi/) | Filter gross sales by market and date. Open a month to inspect daily totals. |
| [NexusRAG](https://github.com/HasnainChavhan/nexusrag) | [Find supporting passages](https://hasnainchavhan.github.io/tools/nexusrag/) | Rank lines from multiple documents by relevance and export an evidence pack with citations. |
| [CodeAtlas](https://github.com/HasnainChavhan/codeatlas) | [Map a codebase](https://hasnainchavhan.github.io/tools/codeatlas/) | Inspect the composition and largest files of a public GitHub repository without running code. |
| [ParkSight](https://github.com/HasnainChavhan/parksight) | [Monitor capacity](https://hasnainchavhan.github.io/tools/parksight/) | Identify Singapore car parks under pressure and export a watchlist by occupancy. |
| [Distro Orchestra](https://github.com/HasnainChavhan/distro-orchestra) | [Triage review feedback](https://hasnainchavhan.github.io/tools/distro-orchestra/) | Classify a batch of English reviews on your device and inspect the words behind each result. |
| [AegisRisk](https://github.com/HasnainChavhan/aegisrisk) | [Review forecast errors](https://hasnainchavhan.github.io/tools/aegisrisk/) | Compare aggregate errors on historical credit outcomes or your own labelled predictions. |
| [ParkSmart Pro](https://github.com/HasnainChavhan/parksmart-pro) | [Find a parking space](https://hasnainchavhan.github.io/tools/parksmart-pro/) | Look up car lots in Singapore by street or car park code and save frequent stops. |
| [Kira Local](https://github.com/HasnainChavhan/kira-local) | [Read a document](https://hasnainchavhan.github.io/tools/kira-local/) | Find exact phrases in your text, move between matches and hear passages using a device voice. |
| [Kira Routine](https://github.com/HasnainChavhan/kira-routine) | [Plan your day](https://hasnainchavhan.github.io/tools/kira-routine/) | Track daily tasks on this device and export recurring events to your calendar. |
| [Sentinel Audit](https://github.com/HasnainChavhan/sentinel-audit) | [Review dependency reports](https://hasnainchavhan.github.io/tools/sentinel-audit/) | Organize an existing npm audit report by severity and prioritize packages with available fixes. |
| [AlgoLab](https://github.com/HasnainChavhan/algolab) | [Trace insertion sort](https://hasnainchavhan.github.io/tools/algolab/) | Step through your own array and count comparisons and shifts as the sorted prefix grows. |

### Sources and boundaries

- [HDB Carpark Availability](https://api.data.gov.sg/v1/transport/carpark-availability) and [HDB Carpark Information](https://data.gov.sg/datasets/d_23f946fa557947f93a8043bbef41dd09/view), data.gov.sg, accessed 2 January 2027 under the [Singapore Open Data Licence](https://data.gov.sg/open-data-licence). Availability loads on open or refresh. Readings older than 15 minutes are marked historical. Only car lots with plausible counts are shown. An archived snapshot is used on network errors. No booking or camera access.
- [Online Retail](https://doi.org/10.24432/C5BW33), Daqing Chen. UK store, December 2010 to 9 December 2011. Excludes cancelled invoices and nonpositive quantity or unit price. Gross line amounts are rounded to pence, then aggregated per day and market with distinct invoice counts. The final month is partial.
- [Iranian Churn](https://doi.org/10.24432/C5JW3Z) and [Default of Credit Card Clients](https://doi.org/10.24432/C55S3H), I. C. Yeh for the latter. Random forests use service activity or payment history, excluding demographic fields. Only aggregate confusion counts at 101 thresholds and ROC AUC are shipped. These historical splits do not establish fairness, calibration or future accuracy. Never use for credit or individual decisions.
- [Sentiment Labelled Sentences](https://doi.org/10.24432/C57604), Kotzias. English letter tokens appearing in two or more training documents. Local multinomial Naive Bayes sums token log likelihood ratios. Absolute scores below 0.3 go to manual review. Binary accuracy is measured before this rule.
- These four UCI datasets are used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes are described above. The models use a stratified random 75/25 split with seed 42. [Rebuild script](../scripts/benchmarks.py) and [build dependencies](../.github/workflows/benchmarks.yml). Review generated artifacts before replacing files in tools/data. No automatic dataset publication.

### Working with files

Use UTF-8 CSV with comma separators and unique headers. Include one record per row. Limits are 4 MB per file, 20,000 rows and 100 columns. Export JSON preserves numbers and text without embedding spreadsheet formulas. Check the result before downstream import.

| Tool | Required headers | Rules |
| --- | --- | --- |
| LedgerBridge | reference,currency,amount | Compare signed amounts with up to two decimal places. Repeated references are grouped per currency and flagged even when totals agree. |
| CodeLens BI | date,market,orders,units,revenue | ISO dates, integer orders and units, nonnegative GBP sales. Use nonoverlapping summaries. |
| AegisML and AegisRisk | label,probability | Observed binary outcome and positive-class probability. |

Browser workspace files stay in memory. Reload to clear inputs. Exported copies remain on your device. Saved tasks and parking favorites use browser storage shared by the site origin. Use nonsensitive inputs only. GitHub receives public repository names and data.gov.sg receives parking feed requests. Hosted Render applications have separate data handling. No cross-device sync, availability guarantee, payment processing or production compliance certification.

The [original lab](https://hasnainchavhan.github.io/lab.html) remains available for teaching examples.

## Product pages

Each browser product has four bookmarkable sections. Workspace results remain available as you navigate within the tab. Reports support filtering, sorting, printing and JSON downloads. Direct report URLs start empty until you run the tool in that tab. Reloading or switching products clears temporary results. Save report explicitly keeps a snapshot of full result tables on this device.

| Overview | Workspace | Results | Instructions |
| --- | --- | --- | --- |
| [StockRelay](https://hasnainchavhan.github.io/tools/stockrelay/#overview) | [Inspect station capacity](https://hasnainchavhan.github.io/tools/stockrelay/#workspace) | [Report](https://hasnainchavhan.github.io/tools/stockrelay/#report) | [Guide](https://hasnainchavhan.github.io/tools/stockrelay/#guide) |
| [LedgerBridge](https://hasnainchavhan.github.io/tools/ledgerbridge/#overview) | [Reconcile payouts](https://hasnainchavhan.github.io/tools/ledgerbridge/#workspace) | [Report](https://hasnainchavhan.github.io/tools/ledgerbridge/#report) | [Guide](https://hasnainchavhan.github.io/tools/ledgerbridge/#guide) |
| [AegisML](https://hasnainchavhan.github.io/tools/aegisml/#overview) | [Evaluate churn alerts](https://hasnainchavhan.github.io/tools/aegisml/#workspace) | [Report](https://hasnainchavhan.github.io/tools/aegisml/#report) | [Guide](https://hasnainchavhan.github.io/tools/aegisml/#guide) |
| [PulseETL](https://hasnainchavhan.github.io/tools/pulse-etl/#overview) | [Prepare an event batch](https://hasnainchavhan.github.io/tools/pulse-etl/#workspace) | [Report](https://hasnainchavhan.github.io/tools/pulse-etl/#report) | [Guide](https://hasnainchavhan.github.io/tools/pulse-etl/#guide) |
| [Kira Document Evidence](https://hasnainchavhan.github.io/tools/kira-document-evidence/#overview) | [Build an evidence brief](https://hasnainchavhan.github.io/tools/kira-document-evidence/#workspace) | [Report](https://hasnainchavhan.github.io/tools/kira-document-evidence/#report) | [Guide](https://hasnainchavhan.github.io/tools/kira-document-evidence/#guide) |
| [CodeLens BI](https://hasnainchavhan.github.io/tools/codelens-bi/#overview) | [Explore retail sales](https://hasnainchavhan.github.io/tools/codelens-bi/#workspace) | [Report](https://hasnainchavhan.github.io/tools/codelens-bi/#report) | [Guide](https://hasnainchavhan.github.io/tools/codelens-bi/#guide) |
| [Kira Speech Studio](https://hasnainchavhan.github.io/tools/kira-speech-studio/#overview) | [Prepare a narration](https://hasnainchavhan.github.io/tools/kira-speech-studio/#workspace) | [Report](https://hasnainchavhan.github.io/tools/kira-speech-studio/#report) | [Guide](https://hasnainchavhan.github.io/tools/kira-speech-studio/#guide) |
| [LeadForge](https://hasnainchavhan.github.io/tools/leadforge/#overview) | [Organize a company list](https://hasnainchavhan.github.io/tools/leadforge/#workspace) | [Report](https://hasnainchavhan.github.io/tools/leadforge/#report) | [Guide](https://hasnainchavhan.github.io/tools/leadforge/#guide) |
| [NexusRAG](https://hasnainchavhan.github.io/tools/nexusrag/#overview) | [Find supporting passages](https://hasnainchavhan.github.io/tools/nexusrag/#workspace) | [Report](https://hasnainchavhan.github.io/tools/nexusrag/#report) | [Guide](https://hasnainchavhan.github.io/tools/nexusrag/#guide) |
| [CodeAtlas](https://hasnainchavhan.github.io/tools/codeatlas/#overview) | [Map a codebase](https://hasnainchavhan.github.io/tools/codeatlas/#workspace) | [Report](https://hasnainchavhan.github.io/tools/codeatlas/#report) | [Guide](https://hasnainchavhan.github.io/tools/codeatlas/#guide) |
| [ParkSight](https://hasnainchavhan.github.io/tools/parksight/#overview) | [Monitor capacity](https://hasnainchavhan.github.io/tools/parksight/#workspace) | [Report](https://hasnainchavhan.github.io/tools/parksight/#report) | [Guide](https://hasnainchavhan.github.io/tools/parksight/#guide) |
| [Distro Orchestra](https://hasnainchavhan.github.io/tools/distro-orchestra/#overview) | [Triage review feedback](https://hasnainchavhan.github.io/tools/distro-orchestra/#workspace) | [Report](https://hasnainchavhan.github.io/tools/distro-orchestra/#report) | [Guide](https://hasnainchavhan.github.io/tools/distro-orchestra/#guide) |
| [AegisRisk](https://hasnainchavhan.github.io/tools/aegisrisk/#overview) | [Review forecast errors](https://hasnainchavhan.github.io/tools/aegisrisk/#workspace) | [Report](https://hasnainchavhan.github.io/tools/aegisrisk/#report) | [Guide](https://hasnainchavhan.github.io/tools/aegisrisk/#guide) |
| [ParkSmart Pro](https://hasnainchavhan.github.io/tools/parksmart-pro/#overview) | [Find a parking space](https://hasnainchavhan.github.io/tools/parksmart-pro/#workspace) | [Report](https://hasnainchavhan.github.io/tools/parksmart-pro/#report) | [Guide](https://hasnainchavhan.github.io/tools/parksmart-pro/#guide) |
| [Kira Local](https://hasnainchavhan.github.io/tools/kira-local/#overview) | [Read a document](https://hasnainchavhan.github.io/tools/kira-local/#workspace) | [Report](https://hasnainchavhan.github.io/tools/kira-local/#report) | [Guide](https://hasnainchavhan.github.io/tools/kira-local/#guide) |
| [Kira Routine](https://hasnainchavhan.github.io/tools/kira-routine/#overview) | [Plan your day](https://hasnainchavhan.github.io/tools/kira-routine/#workspace) | [Report](https://hasnainchavhan.github.io/tools/kira-routine/#report) | [Guide](https://hasnainchavhan.github.io/tools/kira-routine/#guide) |
| [Sentinel Audit](https://hasnainchavhan.github.io/tools/sentinel-audit/#overview) | [Review dependency reports](https://hasnainchavhan.github.io/tools/sentinel-audit/#workspace) | [Report](https://hasnainchavhan.github.io/tools/sentinel-audit/#report) | [Guide](https://hasnainchavhan.github.io/tools/sentinel-audit/#guide) |
| [AlgoLab](https://hasnainchavhan.github.io/tools/algolab/#overview) | [Trace insertion sort](https://hasnainchavhan.github.io/tools/algolab/#workspace) | [Report](https://hasnainchavhan.github.io/tools/algolab/#report) | [Guide](https://hasnainchavhan.github.io/tools/algolab/#guide) |

[Catalyst IDE](https://catalyst-ide.onrender.com/) has a dedicated six-page application with a project dashboard, editor, review, task board, activity and settings. Its model integration requires a compatible device. See the [IDE documentation](https://github.com/HasnainChavhan/catalyst-ide#readme).

StockRelay, PulseETL, Kira Document Evidence, Kira Speech Studio and LeadForge include separate links to their existing applications. The browser pages complement them with station capacity analysis, batch preparation, text evidence, narration planning and company-list checks respectively. Results do not automatically transfer between sites.

Station availability from [Oslo City Bike](https://oslobysykkel.no/en/open-data) is distributed under [NLOD 2.0](https://data.norge.no/nlod/en/2.0). Check the feed timestamp before using results.

## Public access

[Launch MHC Tools](https://hasnainchavhan.github.io/tools/) without a login. Favorites and saved reports belong to a browser profile. Saved reports are unencrypted, and deleting one does not remove previously downloaded files. Use the My reports tab to inspect or delete them. Avoid confidential data, particularly on shared devices. Clearing site data deletes local reports, schedules and favorites. No analytics or registration service is required.

The app directory and local operations can run offline once the assets finish caching. Opening live data, the original hosted applications and public GitHub trees requires internet access. CodeAtlas also accepts multiple local files for an offline name and size inventory. Offline reports describe data at save time and should not be used as current availability.

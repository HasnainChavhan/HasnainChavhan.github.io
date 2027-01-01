export default {
  "ledgerbridge": [
    "Settlement review",
    "Choose two CSVs with reference, currency and amount headers.",
    "Reconcile signed ledger entries against payouts, then filter exceptions.",
    "Confirm duplicate references manually. A positive difference means the payout exceeds the ledger.",
    "reference,currency,amount"
  ],
  "aegisml": [
    "Churn operations",
    "Start with UCI Iranian Churn or choose your model predictions.",
    "Adjust the alert threshold. Watch recall and the number of flagged customers together.",
    "Check missed positives against false alarms before selecting a threshold.",
    "label,probability"
  ],
  "aegisrisk": [
    "Model validation",
    "Start with historical UCI credit outcomes or your labelled scores.",
    "Compare errors at different thresholds. A score equal to the cutoff is positive.",
    "Assess aggregate accuracy only. This tool cannot decide credit eligibility.",
    "label,probability"
  ],
  "codelens-bi": [
    "Sales intelligence",
    "Choose a market or import daily sales in GBP.",
    "Narrow the date range, then open a month to see its daily totals.",
    "Use the report to compare gross sales. The UCI data ends partway through December 2011.",
    "date,market,orders,units,revenue"
  ],
  "nexusrag": [
    "Research library",
    "Select up to 20 text or Markdown files totalling 4 MB or less.",
    "Search for one to twenty words. More distinctive terms carry more weight.",
    "Check the original lines before quoting a match. Scores reflect relevance, not certainty."
  ],
  "codeatlas": [
    "Repository explorer",
    "Enter a public GitHub owner and repository separated by a slash.",
    "Load the default branch and narrow the tree with a path fragment.",
    "Inspect assets separately from code. Generated files can dominate byte totals."
  ],
  "parksight": [
    "Capacity watch",
    "Refresh the Singapore HDB feed and check the reported time.",
    "Set an occupancy floor and filter by street, code or saved locations.",
    "Check historical readings separately from current reports before acting."
  ],
  "parksmart-pro": [
    "Parking finder",
    "Enter a street name or an HDB car park code.",
    "Set a minimum number of free car lots and save convenient locations.",
    "Refresh before leaving. Availability may change and saving does not reserve a space."
  ],
  "distro-orchestra": [
    "Feedback inbox",
    "Load one English review per line or paste up to 2,000 reviews.",
    "Analyze sentiment on your device. Focus on lines marked Review first.",
    "Read the original wording and contributing words. Negation and sarcasm can confuse the classifier."
  ],
  "kira-local": [
    "Reading room",
    "Open a plain text or Markdown document and enter an optional phrase.",
    "Move between matches and play individual lines with a local voice when available.",
    "Check line numbers in the original before citing an excerpt."
  ],
  "kira-routine": [
    "Daily schedule",
    "Set a task name and local start time.",
    "Mark tasks complete as you go. The daily status resets at midnight.",
    "Export an ICS file to add recurring events to your calendar. Changes stay in this browser."
  ],
  "sentinel-audit": [
    "Dependency review",
    "Select an existing npm audit v2 JSON report.",
    "Filter by severity and inspect direct dependencies and suggested fixes.",
    "Test dependency updates in your project. The viewer makes no package changes."
  ],
  "algolab": [
    "Algorithm lab",
    "Enter two to forty integers separated by commas.",
    "Step through adjacent comparisons and watch the sorted prefix grow.",
    "Compare movement counts on sorted and reversed input. Export the steps for revision."
  ],
  "stockrelay": [
    "Fleet operations",
    "Load the Oslo feed or choose a GBFS station status file.",
    "Inspect empty, full and restricted stations. Filter by name or ID.",
    "Open Plan transfers for historical replay and redistribution planning."
  ],
  "pulse-etl": [
    "Pipeline intake",
    "Paste a JSON array of up to 200 objects or a records envelope.",
    "Inspect duplicate objects and invalid rows. Download a unique batch.",
    "Use the Python pipeline to verify event-level rules on nonsensitive test data."
  ],
  "kira-document-evidence": [
    "Evidence desk",
    "Paste source text or load a UTF-8 file.",
    "Find an exact phrase and inspect the surrounding lines.",
    "Export a brief with locations. Open Search PDFs to retrieve ranked passages from PDFs."
  ],
  "kira-speech-studio": [
    "Narration studio",
    "Load a script and set a reading pace between 60 and 300 words per minute.",
    "Inspect segment lengths or listen to a preview with an installed voice.",
    "Use Generate an MP3 for hosted Marathi, Hindi, Bengali or Tamil synthesis."
  ],
  "leadforge": [
    "Organization research",
    "Prepare a CSV with one organization record per row.",
    "Filter by sector or location and inspect name collisions.",
    "Check each repeated name before merging. No contacts are collected or messaged.",
    "company,sector,location,need"
  ]
}

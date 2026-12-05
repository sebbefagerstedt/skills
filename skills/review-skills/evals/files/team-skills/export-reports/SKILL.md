---
name: export-reports
description: Exports the weekly finance reports from the ledger to PDF and Excel. Use when the user asks for the weekly report, an export, or a PDF or Excel version of the ledger.
---

# Export reports

1. Read `finance/ledger.csv`.
2. Group rows by supplier and sum net, VAT and gross.
3. Write `reports/<yyyy-ww>.xlsx` and a PDF with the same table.

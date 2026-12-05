---
name: processing-invoices
description: Extracts supplier, invoice number, dates, line items and totals from supplier invoices (PDF or scanned image) and books them in the finance ledger CSV. Use when the user shares an invoice, asks to book, log or reconcile invoices, or mentions accounts payable. Not for customer invoices we send out.
---

# Processing invoices

1. Read the invoice. For scanned images, read the text from the image directly.
2. Extract the fields in [fields.md](fields.md). If a required field is missing, ask the user; do not guess amounts.
3. Check: line items sum to the net total, and net + VAT = gross. If not, report the difference and stop.
4. Append one row per invoice to `finance/ledger.csv` using the column order in [fields.md](fields.md).
5. Reply with the row you added.

Duplicates: if the supplier and invoice number are already in the ledger, do not add a row; tell the user which row matches.

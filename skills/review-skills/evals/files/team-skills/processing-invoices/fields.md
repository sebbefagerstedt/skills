# Invoice fields

Column order in `finance/ledger.csv`:

| Column | Required | Format |
|---|---|---|
| supplier | yes | Legal name as printed |
| invoice_number | yes | As printed |
| invoice_date | yes | YYYY-MM-DD |
| due_date | yes | YYYY-MM-DD |
| currency | yes | ISO 4217, e.g. SEK |
| net | yes | Decimal point, no thousands separator |
| vat | yes | Same format as net |
| gross | yes | Same format as net |
| po_number | no | Empty if none |

Example row:
`Nordic Paper AB,INV-20931,2026-11-28,2026-12-28,SEK,12000.00,3000.00,15000.00,PO-4411`

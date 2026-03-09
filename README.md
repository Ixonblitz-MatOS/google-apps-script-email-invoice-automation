# Google Apps Script Email Invoice Automation

## Overview
A Google Apps Script workflow for processing business emails and converting them into spreadsheet records, generated documents, optional PDFs, and automated email responses.

## Business Use Cases
- Invoice intake and receipt generation
- Order confirmation processing
- Appointment/request intake workflows
- Admin follow-up automation for small operations teams

## Key Features
- Gmail inbox query processing
- Duplicate prevention using Gmail message IDs
- Structured transaction logging to Google Sheets
- Template-based Google Docs generation
- Optional PDF conversion and Drive storage
- Automated response email to customer
- Time-trigger execution support
- Config sheet-driven runtime behavior

## Project Structure
```text
google-apps-script-email-invoice-automation/
├── README.md
├── src/
│   ├── Code.gs
│   ├── Config.gs
│   ├── GmailProcessor.gs
│   ├── SheetService.gs
│   ├── DocService.gs
│   ├── EmailService.gs
│   ├── Parser.gs
│   └── Utils.gs
├── appsscript.json
└── demo/
```

## Setup
1. Create a Google Sheet with tabs `Config` and `Invoices`.
2. Add config keys in `Config` sheet:
- `GMAIL_QUERY`
- `PROCESSED_LABEL`
- `DESTINATION_SHEET_ID`
- `DOCS_TEMPLATE_ID`
- `DRIVE_FOLDER_ID`
- `SENDER_EMAIL`
- `PROCESSING_ENABLED`
3. Paste files into Apps Script project or push with clasp.
4. Run `installHourlyTrigger()` once.
5. Run `runInvoiceAutomation()` manually for first authorization.

## Required Scopes
Configured in `appsscript.json` for Gmail, Sheets, Docs, Drive, triggers, and send mail.

## Example Reference
Drive folder with sample generated docs/PDF outputs:
- [Google Drive Example Output](https://drive.google.com/drive/folders/1_n5CsxX1y7qBgSj58Zh2Sjooo7c3-gtz?usp=drive_link)

## Duplicate Prevention
- Checks existing Message IDs in the `Invoices` sheet before processing.
- Applies configured Gmail label after successful handling.

## Freelance Use Cases
- SMB invoice/receipt workflows
- Booking and onboarding request processing
- Email-driven operations automation

## What I Would Customize For a Client
- Parsing rules by email template
- Invoice document template fields
- Trigger cadence and retry policy
- Error logging sheet + admin alerts

## Production Improvements
- HTML email templates
- Dedicated error log sheet
- Retry queue for failed sends
- Multi-template routing by message type

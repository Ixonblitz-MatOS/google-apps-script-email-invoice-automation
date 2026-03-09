function appendInvoiceRow(sheetId, parsed, messageId) {
  const ss = SpreadsheetApp.openById(sheetId);
  const sheet = ss.getSheetByName("Invoices") || ss.insertSheet("Invoices");

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Message ID",
      "Customer Name",
      "Customer Email",
      "Order ID",
      "Invoice Number",
      "Total",
      "Due Date",
      "Notes"
    ]);
  }

  sheet.appendRow([
    new Date(),
    messageId,
    parsed.customerName,
    parsed.customerEmail,
    parsed.orderId,
    parsed.invoiceNumber,
    parsed.total,
    parsed.dueDate,
    parsed.notes
  ]);
}

function isDuplicateMessage(sheetId, messageId) {
  const ss = SpreadsheetApp.openById(sheetId);
  const sheet = ss.getSheetByName("Invoices");
  if (!sheet || sheet.getLastRow() < 2) {
    return false;
  }

  const ids = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues().flat();
  return ids.indexOf(messageId) !== -1;
}

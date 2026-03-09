function getConfig() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName("Config");
  if (!sheet) {
    throw new Error("Config sheet not found.");
  }

  const values = sheet.getDataRange().getValues();
  const map = {};
  values.slice(1).forEach((row) => {
    map[String(row[0]).trim()] = row[1];
  });

  return {
    gmailQuery: map.GMAIL_QUERY || 'label:inbox subject:(invoice OR order)',
    processedLabel: map.PROCESSED_LABEL || 'processed-by-automation',
    sheetId: map.DESTINATION_SHEET_ID || ss.getId(),
    docsTemplateId: map.DOCS_TEMPLATE_ID || '',
    driveFolderId: map.DRIVE_FOLDER_ID || '',
    senderEmail: map.SENDER_EMAIL || Session.getActiveUser().getEmail(),
    processingEnabled: String(map.PROCESSING_ENABLED || 'true').toLowerCase() === 'true'
  };
}

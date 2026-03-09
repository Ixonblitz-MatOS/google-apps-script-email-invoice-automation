function createInvoiceDocument(config, parsed, messageId) {
  if (!config.docsTemplateId) {
    return { docId: '', pdfId: '' };
  }

  const copy = DriveApp.getFileById(config.docsTemplateId).makeCopy('Invoice-' + messageId);
  const docId = copy.getId();
  const doc = DocumentApp.openById(docId);
  const body = doc.getBody();

  body.replaceText('{{CUSTOMER_NAME}}', parsed.customerName || '');
  body.replaceText('{{CUSTOMER_EMAIL}}', parsed.customerEmail || '');
  body.replaceText('{{ORDER_ID}}', parsed.orderId || '');
  body.replaceText('{{INVOICE_NUMBER}}', parsed.invoiceNumber || '');
  body.replaceText('{{TOTAL}}', parsed.total || '');
  body.replaceText('{{DUE_DATE}}', parsed.dueDate || '');
  body.replaceText('{{NOTES}}', parsed.notes || '');
  doc.saveAndClose();

  let pdfId = '';
  if (config.driveFolderId) {
    const folder = DriveApp.getFolderById(config.driveFolderId);
    const pdf = copy.getAs(MimeType.PDF);
    const pdfFile = folder.createFile(pdf).setName('Invoice-' + messageId + '.pdf');
    pdfId = pdfFile.getId();
  }

  return { docId: docId, pdfId: pdfId };
}

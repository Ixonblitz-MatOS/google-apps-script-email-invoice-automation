function sendInvoiceResponse(config, parsed, docMeta) {
  if (!parsed.customerEmail) {
    return;
  }

  const subject = 'Invoice Processed: ' + (parsed.invoiceNumber || parsed.orderId || 'Request');
  const lines = [
    'Hello ' + (parsed.customerName || 'there') + ',',
    '',
    'Your invoice request has been processed.',
    'Invoice Number: ' + (parsed.invoiceNumber || 'N/A'),
    'Total: ' + (parsed.total || 'N/A'),
    ''
  ];

  if (docMeta.docId) {
    lines.push('Document: https://docs.google.com/document/d/' + docMeta.docId);
  }
  if (docMeta.pdfId) {
    lines.push('PDF: https://drive.google.com/file/d/' + docMeta.pdfId + '/view');
  }

  lines.push('', 'Regards,', config.senderEmail);

  GmailApp.sendEmail(parsed.customerEmail, subject, lines.join('\n'));
}

function parseInvoiceEmail(message) {
  const subject = message.getSubject() || '';
  const body = message.getPlainBody() || '';
  const content = subject + '\n' + body;

  return {
    customerName: firstMatch(content, /Customer\s*Name:\s*(.+)/i),
    customerEmail: firstMatch(content, /Email:\s*([\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/i) || parseAddress(message.getFrom()),
    orderId: firstMatch(content, /Order\s*ID:\s*([A-Za-z0-9-]+)/i),
    invoiceNumber: firstMatch(content, /Invoice\s*#?:\s*([A-Za-z0-9-]+)/i),
    total: firstMatch(content, /(\$\s?\d+(?:\.\d{2})?)/i),
    dueDate: firstMatch(content, /(\d{4}-\d{2}-\d{2})/i),
    notes: 'Parsed automatically from Gmail'
  };
}

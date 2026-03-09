function runInvoiceAutomation() {
  const config = getConfig();
  if (!config.processingEnabled) {
    logInfo("Processing disabled via config.");
    return;
  }

  const messages = searchTargetMessages(config.gmailQuery, 20);
  const processed = [];

  messages.forEach((message) => {
    const messageId = message.getId();
    if (isDuplicateMessage(config.sheetId, messageId)) {
      return;
    }

    const parsed = parseInvoiceEmail(message);
    appendInvoiceRow(config.sheetId, parsed, messageId);

    const docMeta = createInvoiceDocument(config, parsed, messageId);
    sendInvoiceResponse(config, parsed, docMeta);

    markMessageProcessed(message, config.processedLabel);
    processed.push(messageId);
  });

  logInfo("Processed messages: " + processed.length);
}

function installHourlyTrigger() {
  ScriptApp.getProjectTriggers().forEach((trigger) => {
    if (trigger.getHandlerFunction() === "runInvoiceAutomation") {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger("runInvoiceAutomation")
    .timeBased()
    .everyHours(1)
    .create();
}

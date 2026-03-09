function searchTargetMessages(query, limit) {
  const threads = GmailApp.search(query, 0, limit);
  const messages = [];

  threads.forEach((thread) => {
    thread.getMessages().forEach((message) => {
      messages.push(message);
    });
  });

  return messages;
}

function markMessageProcessed(message, labelName) {
  const label = GmailApp.getUserLabelByName(labelName) || GmailApp.createLabel(labelName);
  message.getThread().addLabel(label);
}

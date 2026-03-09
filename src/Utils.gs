function firstMatch(text, regex) {
  const match = text.match(regex);
  return match ? String(match[1]).trim() : '';
}

function parseAddress(fromHeader) {
  const match = String(fromHeader || '').match(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/);
  return match ? match[0] : '';
}

function logInfo(message) {
  console.log('[INFO] ' + message);
}

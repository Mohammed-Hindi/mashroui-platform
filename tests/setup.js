const fs = require('fs');
const path = require('path');

function loadDocument() {
  const html = fs.readFileSync(
    path.resolve(__dirname, '..', 'index.html'),
    'utf-8'
  );
  document.documentElement.innerHTML = html;

  const langMatch = html.match(/< *html[^>]*\slang=["']([^"']*)["']/);
  const dirMatch = html.match(/< *html[^>]*\sdir=["']([^"']*)["']/);
  if (langMatch) document.documentElement.setAttribute('lang', langMatch[1]);
  if (dirMatch) document.documentElement.setAttribute('dir', dirMatch[1]);

  return document;
}

module.exports = { loadDocument };

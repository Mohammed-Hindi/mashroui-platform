const { loadDocument } = require('./setup');

describe('Document Metadata', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have correct lang attribute (Arabic)', () => {
    const html = document.querySelector('html');
    expect(html.getAttribute('lang')).toBe('ar');
  });

  test('should have RTL direction', () => {
    const html = document.querySelector('html');
    expect(html.getAttribute('dir')).toBe('rtl');
  });

  test('should have UTF-8 charset meta tag', () => {
    const charset = document.querySelector('meta[charset]');
    expect(charset).not.toBeNull();
    expect(charset.getAttribute('charset')).toBe('UTF-8');
  });

  test('should have viewport meta tag for responsiveness', () => {
    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).not.toBeNull();
    expect(viewport.getAttribute('content')).toContain('width=device-width');
    expect(viewport.getAttribute('content')).toContain('initial-scale=1.0');
  });

  test('should have the correct page title', () => {
    const title = document.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent).toBe('منصة مشروعي');
  });

  test('should have a favicon link', () => {
    const favicon = document.querySelector('link[rel="icon"]');
    expect(favicon).not.toBeNull();
    expect(favicon.getAttribute('href')).toBe('favicon.ico');
  });
});

describe('External Resources', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should include Bootstrap 5 CSS', () => {
    const bootstrapCSS = document.querySelector(
      'link[href*="bootstrap@5"]'
    );
    expect(bootstrapCSS).not.toBeNull();
    expect(bootstrapCSS.getAttribute('rel')).toBe('stylesheet');
  });

  test('should include Cairo Google Font', () => {
    const fontLink = document.querySelector(
      'link[href*="fonts.googleapis.com"][href*="Cairo"]'
    );
    expect(fontLink).not.toBeNull();
  });

  test('should include Bootstrap JS bundle', () => {
    const bootstrapJS = document.querySelector(
      'script[src*="bootstrap@5"][src*="bundle"]'
    );
    expect(bootstrapJS).not.toBeNull();
  });
});

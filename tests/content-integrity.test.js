const { loadDocument } = require('./setup');
const fs = require('fs');
const path = require('path');

describe('Content Integrity', () => {
  let htmlContent;

  beforeAll(() => {
    loadDocument();
    htmlContent = fs.readFileSync(
      path.resolve(__dirname, '..', 'index.html'),
      'utf-8'
    );
  });

  test('should have well-formed HTML with no unclosed major tags', () => {
    const majorTags = ['div', 'header', 'footer', 'ul', 'li', 'span', 'p'];
    majorTags.forEach((tag) => {
      const openCount = (htmlContent.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length;
      const closeCount = (htmlContent.match(new RegExp(`</${tag}>`, 'g')) || []).length;
      expect(openCount).toBe(closeCount);
    });
  });

  test('all section headings should have non-empty text', () => {
    const titles = document.querySelectorAll('.section-title span:not(.icon-box)');
    titles.forEach((title) => {
      expect(title.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  test('no info-card should have empty paragraphs', () => {
    const paragraphs = document.querySelectorAll('.info-card p');
    paragraphs.forEach((p) => {
      expect(p.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  test('no info-card should have empty h4 headings', () => {
    const headings = document.querySelectorAll('.info-card h4');
    headings.forEach((h) => {
      expect(h.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  test('should not contain placeholder or TODO text', () => {
    const bodyText = document.body.textContent;
    expect(bodyText).not.toContain('TODO');
    expect(bodyText).not.toContain('FIXME');
    expect(bodyText).not.toContain('Lorem ipsum');
    expect(bodyText).not.toContain('placeholder');
  });

  test('should have consistent problem-solution pairing', () => {
    const wrappers = document.querySelectorAll('.card-wrapper');
    wrappers.forEach((wrapper) => {
      const problems = wrapper.querySelectorAll('.problem-card');
      const solutions = wrapper.querySelectorAll('.solution-card');
      expect(problems.length).toBe(1);
      expect(solutions.length).toBe(1);
    });
  });
});

describe('Accessibility Basics', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('page should have a language attribute', () => {
    const html = document.querySelector('html');
    expect(html.getAttribute('lang')).toBeTruthy();
  });

  test('page should have a direction attribute', () => {
    const html = document.querySelector('html');
    expect(html.getAttribute('dir')).toBeTruthy();
  });

  test('should have exactly one h1 element', () => {
    const h1s = document.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });

  test('should use semantic header element', () => {
    const headers = document.querySelectorAll('header');
    expect(headers.length).toBeGreaterThanOrEqual(1);
  });

  test('should use semantic footer element', () => {
    const footers = document.querySelectorAll('footer');
    expect(footers.length).toBeGreaterThanOrEqual(1);
  });

  test('should have unordered lists with list items', () => {
    const lists = document.querySelectorAll('ul');
    lists.forEach((list) => {
      const items = list.querySelectorAll('li');
      expect(items.length).toBeGreaterThan(0);
    });
  });
});

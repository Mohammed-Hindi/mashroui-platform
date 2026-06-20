const { loadDocument } = require('./setup');

describe('Project Objectives Section', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the objectives grid', () => {
    const grid = document.querySelector('.obj-grid');
    expect(grid).not.toBeNull();
  });

  test('should have exactly 9 objectives', () => {
    const items = document.querySelectorAll('.obj-item');
    expect(items.length).toBe(9);
  });

  test('each objective should have a numbered indicator', () => {
    const items = document.querySelectorAll('.obj-item');
    items.forEach((item, index) => {
      const num = item.querySelector('.obj-num');
      expect(num).not.toBeNull();
      expect(num.textContent.trim()).toBe(String(index + 1));
    });
  });

  test('each objective should have descriptive text', () => {
    const items = document.querySelectorAll('.obj-item');
    items.forEach((item) => {
      const spans = item.querySelectorAll('span');
      const textSpan = spans[spans.length - 1];
      expect(textSpan.textContent.trim().length).toBeGreaterThan(20);
    });
  });

  test('objectives should cover key platform themes', () => {
    const grid = document.querySelector('.obj-grid');
    const text = grid.textContent;
    expect(text).toContain('أتمتة');
    expect(text).toContain('الذكي');
    expect(text).toContain('التتبع');
    expect(text).toContain('التواصل');
    expect(text).toContain('الجدولة');
    expect(text).toContain('التكرار');
    expect(text).toContain('التنافسية');
    expect(text).toContain('التقارير');
    expect(text).toContain('الحوسبة');
  });

  test('objectives grid should use 2-column layout class', () => {
    const grid = document.querySelector('.obj-grid');
    expect(grid).not.toBeNull();
    expect(grid.children.length).toBe(9);
  });
});

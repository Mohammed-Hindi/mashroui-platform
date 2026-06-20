const { loadDocument } = require('./setup');

describe('Platform Features Section', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the feature list', () => {
    const featureList = document.querySelector('.feature-list');
    expect(featureList).not.toBeNull();
  });

  test('should have exactly 11 features', () => {
    const items = document.querySelectorAll('.feature-list li');
    expect(items.length).toBe(11);
  });

  test('each feature should have a numbered bullet', () => {
    const items = document.querySelectorAll('.feature-list li');
    items.forEach((item, index) => {
      const bullet = item.querySelector('.bullet');
      expect(bullet).not.toBeNull();
      expect(bullet.textContent.trim()).toBe(String(index + 1));
    });
  });

  test('each feature bullet should have a color variant class', () => {
    const validColors = [
      'teal-bullet',
      'blue-bullet',
      'amber-bullet',
      'green-bullet',
      'purple-bullet',
      'red-bullet',
    ];
    const bullets = document.querySelectorAll('.feature-list .bullet');
    bullets.forEach((bullet) => {
      const hasColor = validColors.some((color) =>
        bullet.classList.contains(color)
      );
      expect(hasColor).toBe(true);
    });
  });

  test('each feature should have a bold title', () => {
    const items = document.querySelectorAll('.feature-list li');
    items.forEach((item) => {
      const strong = item.querySelector('strong');
      expect(strong).not.toBeNull();
      expect(strong.textContent.length).toBeGreaterThan(0);
    });
  });

  test('features should cover the key platform capabilities', () => {
    const featureList = document.querySelector('.feature-list');
    const text = featureList.textContent;
    const expectedKeywords = [
      'AI Bot',
      'Version Control',
      'Chart.js',
      'Threaded Comments',
      'PDF',
      'Redundancy Check',
      'Backend Validation',
      'Export',
      'Conditional Rendering',
    ];
    expectedKeywords.forEach((keyword) => {
      expect(text).toContain(keyword);
    });
  });
});

describe('Value Proposition Section', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the value card', () => {
    const valueCard = document.querySelector('.value-card');
    expect(valueCard).not.toBeNull();
  });

  test('should have the value proposition heading', () => {
    const heading = document.querySelector('.value-card h4');
    expect(heading).not.toBeNull();
    expect(heading.textContent).toContain('لماذا هذا المشروع');
  });

  test('should have at least 4 value proposition points', () => {
    const items = document.querySelectorAll('.value-card ul li');
    expect(items.length).toBeGreaterThanOrEqual(4);
  });

  test('each value point should have substantive content', () => {
    const items = document.querySelectorAll('.value-card ul li');
    items.forEach((item) => {
      expect(item.textContent.trim().length).toBeGreaterThan(30);
    });
  });
});

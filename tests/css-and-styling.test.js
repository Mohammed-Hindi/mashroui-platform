const { loadDocument } = require('./setup');

describe('CSS Custom Properties', () => {
  let styleContent;

  beforeAll(() => {
    loadDocument();
    const styleTag = document.querySelector('style');
    styleContent = styleTag ? styleTag.textContent : '';
  });

  test('should define primary color variables', () => {
    expect(styleContent).toContain('--primary:');
    expect(styleContent).toContain('--primary-dark:');
    expect(styleContent).toContain('--primary-light:');
  });

  test('should define accent color variables', () => {
    expect(styleContent).toContain('--accent:');
    expect(styleContent).toContain('--accent-dark:');
  });

  test('should define gold color variables', () => {
    expect(styleContent).toContain('--gold:');
    expect(styleContent).toContain('--gold-light:');
  });

  test('should define shadow variables', () => {
    expect(styleContent).toContain('--shadow-sm:');
    expect(styleContent).toContain('--shadow:');
    expect(styleContent).toContain('--shadow-md:');
    expect(styleContent).toContain('--shadow-lg:');
    expect(styleContent).toContain('--shadow-xl:');
  });

  test('should define border-radius variables', () => {
    expect(styleContent).toContain('--radius-sm:');
    expect(styleContent).toContain('--radius:');
    expect(styleContent).toContain('--radius-lg:');
    expect(styleContent).toContain('--radius-xl:');
  });

  test('should define grayscale color palette', () => {
    expect(styleContent).toContain('--gray-50:');
    expect(styleContent).toContain('--gray-100:');
    expect(styleContent).toContain('--gray-200:');
    expect(styleContent).toContain('--gray-500:');
    expect(styleContent).toContain('--gray-900:');
  });
});

describe('Responsive Design', () => {
  let styleContent;

  beforeAll(() => {
    loadDocument();
    const styleTag = document.querySelector('style');
    styleContent = styleTag ? styleTag.textContent : '';
  });

  test('should have media query for small screens (max-width: 600px)', () => {
    expect(styleContent).toContain('@media (max-width: 600px)');
  });

  test('should have media query for mobile (max-width: 700px)', () => {
    expect(styleContent).toContain('@media (max-width: 700px)');
  });

  test('should have media query for tablets (max-width: 768px)', () => {
    expect(styleContent).toContain('@media (max-width: 768px)');
  });

  test('should have print media query', () => {
    expect(styleContent).toContain('@media print');
  });
});

describe('CSS Class Usage', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should use icon-box color variants correctly', () => {
    const validVariants = ['blue', 'teal', 'amber', 'red', 'purple', 'gold'];
    const iconBoxes = document.querySelectorAll('.icon-box');
    iconBoxes.forEach((box) => {
      const hasVariant = validVariants.some((v) =>
        box.classList.contains(v)
      );
      expect(hasVariant).toBe(true);
    });
  });

  test('should have proper card type class assignments', () => {
    const problemCards = document.querySelectorAll('.info-card.problem-card');
    const solutionCards = document.querySelectorAll('.info-card.solution-card');
    expect(problemCards.length).toBeGreaterThan(0);
    expect(solutionCards.length).toBeGreaterThan(0);
  });

  test('should use label classes on card labels', () => {
    const problemLabels = document.querySelectorAll('.card-label.label-problem');
    const solutionLabels = document.querySelectorAll(
      '.card-label.label-solution'
    );
    expect(problemLabels.length).toBeGreaterThan(0);
    expect(solutionLabels.length).toBeGreaterThan(0);
  });
});

describe('Typography', () => {
  let styleContent;

  beforeAll(() => {
    loadDocument();
    const styleTag = document.querySelector('style');
    styleContent = styleTag ? styleTag.textContent : '';
  });

  test('should use Cairo font family', () => {
    expect(styleContent).toContain("font-family: 'Cairo'");
  });

  test('should set base font-size to 22px', () => {
    expect(styleContent).toContain('font-size: 22px');
  });

  test('should set line-height for readability', () => {
    expect(styleContent).toContain('line-height: 1.8');
  });
});

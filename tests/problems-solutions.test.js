const { loadDocument } = require('./setup');

describe('Problems & Solutions Cards', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have card wrapper containers', () => {
    const wrappers = document.querySelectorAll('.card-wrapper');
    expect(wrappers.length).toBeGreaterThanOrEqual(4);
  });

  test('should have problem cards', () => {
    const problemCards = document.querySelectorAll('.info-card.problem-card');
    expect(problemCards.length).toBeGreaterThanOrEqual(4);
  });

  test('should have solution cards', () => {
    const solutionCards = document.querySelectorAll('.info-card.solution-card');
    expect(solutionCards.length).toBeGreaterThanOrEqual(4);
  });

  test('each card wrapper should contain both a problem and solution card', () => {
    const wrappers = document.querySelectorAll('.card-wrapper');
    wrappers.forEach((wrapper) => {
      const problem = wrapper.querySelector('.info-card.problem-card');
      const solution = wrapper.querySelector('.info-card.solution-card');
      expect(problem).not.toBeNull();
      expect(solution).not.toBeNull();
    });
  });

  test('problem cards should have the correct label', () => {
    const labels = document.querySelectorAll('.card-label.label-problem');
    expect(labels.length).toBeGreaterThanOrEqual(4);
    labels.forEach((label) => {
      expect(label.textContent.length).toBeGreaterThan(0);
    });
  });

  test('solution cards should have the correct label', () => {
    const labels = document.querySelectorAll('.card-label.label-solution');
    expect(labels.length).toBeGreaterThanOrEqual(4);
    labels.forEach((label) => {
      expect(label.textContent.length).toBeGreaterThan(0);
    });
  });
});

describe('Student Problems Section', () => {
  let firstWrapper;

  beforeAll(() => {
    loadDocument();
    firstWrapper = document.querySelectorAll('.card-wrapper')[0];
  });

  test('should address student problems', () => {
    const problemCard = firstWrapper.querySelector('.problem-card');
    expect(problemCard.textContent).toContain('الطلاب');
  });

  test('should list at least 3 student problems', () => {
    const problemCard = firstWrapper.querySelector('.problem-card');
    const headings = problemCard.querySelectorAll('h4');
    expect(headings.length).toBeGreaterThanOrEqual(3);
  });

  test('should provide solutions for each student problem', () => {
    const solutionCard = firstWrapper.querySelector('.solution-card');
    const solutionLabels = solutionCard.querySelectorAll('.label-solution');
    expect(solutionLabels.length).toBeGreaterThanOrEqual(3);
  });
});

describe('Supervisor Problems Section', () => {
  let secondWrapper;

  beforeAll(() => {
    loadDocument();
    secondWrapper = document.querySelectorAll('.card-wrapper')[1];
  });

  test('should address supervisor problems', () => {
    const problemCard = secondWrapper.querySelector('.problem-card');
    expect(problemCard.textContent).toContain('المشرفين');
  });

  test('should list at least 2 supervisor problems', () => {
    const problemCard = secondWrapper.querySelector('.problem-card');
    const headings = problemCard.querySelectorAll('h4');
    expect(headings.length).toBeGreaterThanOrEqual(2);
  });
});

describe('Administration Problems Section', () => {
  let thirdWrapper;

  beforeAll(() => {
    loadDocument();
    thirdWrapper = document.querySelectorAll('.card-wrapper')[2];
  });

  test('should address administration and institutional memory challenges', () => {
    const problemCard = thirdWrapper.querySelector('.problem-card');
    expect(problemCard.textContent).toContain('الإدارة');
  });

  test('should list at least 3 administrative problems', () => {
    const problemCard = thirdWrapper.querySelector('.problem-card');
    const headings = problemCard.querySelectorAll('h4');
    expect(headings.length).toBeGreaterThanOrEqual(3);
  });
});

describe('Examiner Problems Section', () => {
  let fourthWrapper;

  beforeAll(() => {
    loadDocument();
    fourthWrapper = document.querySelectorAll('.card-wrapper')[3];
  });

  test('should address examiner and committee challenges', () => {
    const problemCard = fourthWrapper.querySelector('.problem-card');
    expect(problemCard.textContent).toContain('المناقش');
  });

  test('should list at least 2 examiner problems', () => {
    const problemCard = fourthWrapper.querySelector('.problem-card');
    const headings = problemCard.querySelectorAll('h4');
    expect(headings.length).toBeGreaterThanOrEqual(2);
  });
});

const { loadDocument } = require('./setup');

describe('Page Layout Structure', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the A4 wrapper container', () => {
    const wrapper = document.querySelector('.a4-wrapper');
    expect(wrapper).not.toBeNull();
  });

  test('should have the A4 page container', () => {
    const page = document.querySelector('.a4-page');
    expect(page).not.toBeNull();
  });

  test('should have the page-content container', () => {
    const content = document.querySelector('.page-content');
    expect(content).not.toBeNull();
  });

  test('should have proper nesting: a4-wrapper > a4-page > page-content', () => {
    const wrapper = document.querySelector('.a4-wrapper');
    const page = wrapper.querySelector('.a4-page');
    expect(page).not.toBeNull();
    const content = page.querySelector('.page-content');
    expect(content).not.toBeNull();
  });
});

describe('Header Section', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the proposal header', () => {
    const header = document.querySelector('.proposal-header');
    expect(header).not.toBeNull();
  });

  test('should be a semantic <header> element', () => {
    const header = document.querySelector('header.proposal-header');
    expect(header).not.toBeNull();
  });

  test('should have the brand badge with text "مشروعي"', () => {
    const badge = document.querySelector('.badge-top.brand');
    expect(badge).not.toBeNull();
    expect(badge.textContent.trim()).toBe('مشروعي');
  });

  test('should have the graduation project badge', () => {
    const badges = document.querySelectorAll('.badge-top');
    const gradBadge = Array.from(badges).find((b) =>
      b.textContent.includes('مقترح مشروع تخرج')
    );
    expect(gradBadge).not.toBeNull();
  });

  test('should have h1 with platform name', () => {
    const h1 = document.querySelector('.proposal-header h1');
    expect(h1).not.toBeNull();
    expect(h1.textContent).toContain('منصة مشروعي');
  });

  test('should have a subtitle paragraph', () => {
    const subtitle = document.querySelector('.proposal-header .subtitle');
    expect(subtitle).not.toBeNull();
    expect(subtitle.textContent.length).toBeGreaterThan(0);
  });
});

describe('Abstract Section', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the abstract box', () => {
    const abstractBox = document.querySelector('.abstract-box');
    expect(abstractBox).not.toBeNull();
  });

  test('should have the abstract heading', () => {
    const heading = document.querySelector('.abstract-box h3');
    expect(heading).not.toBeNull();
    expect(heading.textContent).toContain('الملخص');
    expect(heading.textContent).toContain('Abstract');
  });

  test('should have at least 3 abstract paragraphs', () => {
    const paragraphs = document.querySelectorAll('.abstract-box p');
    expect(paragraphs.length).toBeGreaterThanOrEqual(3);
  });

  test('should mention the technology stack (Laravel 12 + Vue 3 + Inertia.js)', () => {
    const abstractBox = document.querySelector('.abstract-box');
    const text = abstractBox.textContent;
    expect(text).toContain('Laravel 12');
    expect(text).toContain('Vue 3');
    expect(text).toContain('Inertia.js');
  });
});

describe('Section Titles', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have multiple section titles', () => {
    const sectionTitles = document.querySelectorAll('.section-title');
    expect(sectionTitles.length).toBeGreaterThanOrEqual(3);
  });

  test('each section title should have an icon-box', () => {
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach((title) => {
      const iconBox = title.querySelector('.icon-box');
      expect(iconBox).not.toBeNull();
    });
  });
});

describe('Footer Section', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the enhanced footer', () => {
    const footer = document.querySelector('.proposal-footer-enhanced');
    expect(footer).not.toBeNull();
  });

  test('should be a semantic <footer> element', () => {
    const footer = document.querySelector('footer.proposal-footer-enhanced');
    expect(footer).not.toBeNull();
  });

  test('should have the supervisor section', () => {
    const supervisor = document.querySelector('.footer-supervisor');
    expect(supervisor).not.toBeNull();
    expect(supervisor.textContent).toContain('مشرف المساق');
  });

  test('should display the supervisor name', () => {
    const supervisorName = document.querySelector('.supervisor-name');
    expect(supervisorName).not.toBeNull();
    expect(supervisorName.textContent).toContain('محمود ظهير');
  });

  test('should have the team section', () => {
    const teamSection = document.querySelector('.footer-team');
    expect(teamSection).not.toBeNull();
  });

  test('should have the prepared-by section', () => {
    const preparedBy = document.querySelector('.footer-prepared-by');
    expect(preparedBy).not.toBeNull();
    expect(preparedBy.textContent).toContain('محمد هشام');
  });
});

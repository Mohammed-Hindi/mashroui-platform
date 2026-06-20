const { loadDocument } = require('./setup');

describe('Team Members Section', () => {
  beforeAll(() => {
    loadDocument();
  });

  test('should have the team list', () => {
    const teamList = document.querySelector('.team-list');
    expect(teamList).not.toBeNull();
  });

  test('should list exactly 4 team members', () => {
    const members = document.querySelectorAll('.team-list li');
    expect(members.length).toBe(4);
  });

  test('each team member should have a number indicator', () => {
    const numbers = document.querySelectorAll('.team-list .member-number');
    expect(numbers.length).toBe(4);
    const numberValues = Array.from(numbers).map((n) =>
      n.textContent.trim()
    );
    expect(numberValues).toContain('1');
    expect(numberValues).toContain('2');
    expect(numberValues).toContain('3');
    expect(numberValues).toContain('4');
  });

  test('each team member should have a name', () => {
    const names = document.querySelectorAll('.team-list .member-name');
    expect(names.length).toBe(4);
    names.forEach((name) => {
      expect(name.textContent.trim().length).toBeGreaterThan(5);
    });
  });

  test('each team member should have a student ID', () => {
    const ids = document.querySelectorAll('.team-list .member-id');
    expect(ids.length).toBe(4);
    ids.forEach((id) => {
      expect(id.textContent.trim()).toMatch(/^\d{9}$/);
    });
  });

  test('should include specific team members by name', () => {
    const teamText = document.querySelector('.team-list').textContent;
    expect(teamText).toContain('محمد هشام اسماعيل الهندي');
    expect(teamText).toContain('محمد زياد حسين الغول');
    expect(teamText).toContain('محمد رفعت سامي النونو');
    expect(teamText).toContain('أنس محمد عودة الشنطي');
  });

  test('should include specific student IDs', () => {
    const teamText = document.querySelector('.team-list').textContent;
    expect(teamText).toContain('120232093');
    expect(teamText).toContain('120230579');
    expect(teamText).toContain('120241548');
    expect(teamText).toContain('120226878');
  });

  test('each member should have proper info wrapper structure', () => {
    const members = document.querySelectorAll('.team-list li');
    members.forEach((member) => {
      const info = member.querySelector('.member-info');
      expect(info).not.toBeNull();
      const name = info.querySelector('.member-name');
      const id = info.querySelector('.member-id');
      expect(name).not.toBeNull();
      expect(id).not.toBeNull();
    });
  });
});

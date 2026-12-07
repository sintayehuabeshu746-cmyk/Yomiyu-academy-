const gradeSelect = document.getElementById('grade');
const subjects = document.getElementById('subjects');
const lessonPanel = document.getElementById('lesson');
const lessonMeta = document.getElementById('lesson-meta');
const lessonTitle = document.getElementById('lesson-title');
const lessonDescription = document.getElementById('lesson-description');

subjects.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-subject]');
  if (!button) return;
  const subject = button.dataset.subject;
  const grade = gradeSelect.value;
  lessonMeta.textContent = `GRADE ${grade} · ${subject.toUpperCase()}`;
  lessonTitle.textContent = `${subject} learning area`;
  lessonDescription.textContent = `This is the ${subject} space for Grade ${grade}. The full learning sequence will be organized by textbook units and learning objectives.`;
  document.querySelector('.panel:not(.lesson)').hidden = true;
  lessonPanel.hidden = false;
});

document.getElementById('back').addEventListener('click', () => {
  lessonPanel.hidden = true;
  document.querySelector('.panel:not(.lesson)').hidden = false;
});

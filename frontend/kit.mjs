// What is particular to Oat UI: where its rules go, its stylesheet and licence.
export const NOTICES = [{ name: 'Oat UI', dir: '@knadh/oat', used: 'The stylesheet' }];

// Oat styles plain elements. Those that REST framework uses for something else are named by what they are here.
export const map = {
  map: {
    button: ['.btn', '.-page'],
    '[type="button"]': [],
    '[type="submit"]': [],
    '[type="reset"]': [],
    '.outline': ['.-button', '.-page-active'],
    '.ghost': '.-page-ghost',
    '.small': '.-page',
    '[data-variant]': ['.btn-danger', '.-login-error'],
    '[data-variant="danger"]': ['.btn-danger', '.-login-error'],
    input: ['.-input', '.-check'],
    textarea: '.-textarea',
    select: '.-select',
    label: ['.-label', '.-side-label', '.-check-label', 'form.form label'],
    '[aria-invalid="true"]': '.-invalid',
    '[role="alert"]': '.-login-error',
    '.card': ['.-card', '.modal-content', '.tab-content'],
    table: '.table',
    thead: '.table > thead',
    tbody: '.table > tbody',
    tr: '.table tr',
    th: '.table th',
    td: '.table td',
  },
  skip: /file-selector-button[:.[]/,
};

export function sheets(read) {
  const { version } = JSON.parse(read('@knadh/oat/package.json'));
  return [{ name: 'oat', title: `Oat UI ${version}`, source: read('@knadh/oat/oat.min.css') }];
}

// Not loaded by the build (files starting with "_" are skipped). Shows the row format.
export default [
  ['easy', 'List mutability', 'Which statement about Python lists is correct?',
    ['They are mutable and can be changed in place', 'They are immutable once created', 'They can only hold values of one type', 'They are always stored in sorted order'], 0, ['python', 'lists']],
  ['medium', 'Mutable default argument', 'What does the call print the second time?',
    ['[1, 1]', '[1]', '[]', 'It raises an error'], 0, ['python', 'functions'],
    'def add(x, acc=[]):\n    acc.append(x)\n    return acc\n\nprint(add(1))\nprint(add(1))'],
];

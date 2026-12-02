const { mkdirSync, writeFileSync } = require('node:fs');

const label = 'Do not stand between this unit and the fridge it checked ten seconds ago.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', label, 'utf8');

import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'alter-sequence-set-logged',
    'alter-sequence-set-unlogged',
    'alter-sequence-owner',
    'alter-sequence-rename',
    'alter-sequence-set-schema',
])
    test(`happy-sql: printer: clause: alter-sequence: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

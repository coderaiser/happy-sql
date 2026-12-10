import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'alter-function-rename',
    'alter-function-owner',
    'alter-function-set-schema',
])
    test(`happy-sql: printer: clause: alter-function: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

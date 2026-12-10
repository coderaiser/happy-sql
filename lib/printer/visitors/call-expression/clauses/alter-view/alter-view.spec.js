import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'alter-view-rename',
    'alter-view-owner',
    'alter-view-set-schema',
    'alter-view-rename-column',
    'alter-view-if-exists',
])
    test(`happy-sql: printer: clause: alter-view: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

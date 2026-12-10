import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

for (const name of ['prepare', 'prepare-params'])
    test(`happy-sql: printer: clause: prepare: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

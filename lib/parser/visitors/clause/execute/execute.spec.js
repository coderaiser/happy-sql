import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'execute',
    'execute-noargs',
    'deallocate',
    'deallocate-all',
    'prepare',
    'prepare-params',
    'prepare-delete',
    'prepare-insert',
])
    test(`happy-sql: parser: clause: execute: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

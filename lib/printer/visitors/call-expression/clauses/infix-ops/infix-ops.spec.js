import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'regex-match',
    'regex-not-match',
    'regex-imatch',
    'regex-not-imatch',
    'matches',
    'overlaps',
    'current-user-no-parens',
])
    test(`happy-sql: printer: clause: infix-ops: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

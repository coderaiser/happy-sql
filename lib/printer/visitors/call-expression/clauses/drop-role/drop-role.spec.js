import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: drop-role', (t) => {
    t.transform('drop-role');
    t.end();
});

test('happy-sql: printer: clause: drop-role-many', (t) => {
    t.transform('drop-role-many');
    t.end();
});

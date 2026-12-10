import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: create-role', (t) => {
    t.transform('create-role');
    t.end();
});

test('happy-sql: printer: clause: create-role-login', (t) => {
    t.transform('create-role-login');
    t.end();
});

import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: revoke-role', (t) => {
    t.transform('revoke-role');
    t.end();
});

test('happy-sql: printer: clause: revoke-from-many', (t) => {
    t.transform('revoke-from-many');
    t.end();
});

test('happy-sql: printer: clause: revoke-role-many', (t) => {
    t.transform('revoke-role-many');
    t.end();
});

import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: grant-role', (t) => {
    t.transform('grant-role');
    t.end();
});

test('happy-sql: printer: clause: grant-role-many', (t) => {
    t.transform('grant-role-many');
    t.end();
});

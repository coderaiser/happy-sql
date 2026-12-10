import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: revoke-privilege', (t) => {
    t.transform('revoke-privilege');
    t.end();
});

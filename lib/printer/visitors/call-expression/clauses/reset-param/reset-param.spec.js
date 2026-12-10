import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: reset-role', (t) => {
    t.transform('reset-role');
    t.end();
});

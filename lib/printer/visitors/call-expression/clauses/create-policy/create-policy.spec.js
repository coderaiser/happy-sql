import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: create-policy', (t) => {
    t.transform('create-policy');
    t.end();
});

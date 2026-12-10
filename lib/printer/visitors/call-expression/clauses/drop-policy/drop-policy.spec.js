import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: drop-policy', (t) => {
    t.transform('drop-policy');
    t.end();
});

import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: alter-role', (t) => {
    t.transform('alter-role');
    t.end();
});

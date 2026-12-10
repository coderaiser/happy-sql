import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: call', (t) => {
    t.transform('call');
    t.end();
});

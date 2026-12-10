import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: deallocate', (t) => {
    t.transform('deallocate');
    t.end();
});

test('happy-sql: printer: clause: deallocate-all', (t) => {
    t.transform('deallocate-all');
    t.end();
});

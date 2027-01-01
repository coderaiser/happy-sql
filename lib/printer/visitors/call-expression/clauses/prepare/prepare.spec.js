import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: prepare: prepare', (t) => {
    t.transform('prepare');
    t.end();
});

test('happy-sql: printer: clause: prepare: prepare-params', (t) => {
    t.transform('prepare-params');
    t.end();
});

import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: execute-prepared: execute', (t) => {
    t.transform('execute');
    t.end();
});

test('happy-sql: printer: clause: execute-prepared: execute-noargs', (t) => {
    t.transform('execute-noargs');
    t.end();
});

test('happy-sql: printer: clause: execute-prepared-args', (t) => {
    t.transform('execute-prepared-args');
    t.end();
});

import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: execute: execute', (t) => {
    t.transform('execute');
    t.end();
});

test('happy-sql: parser: clause: execute: execute-noargs', (t) => {
    t.transform('execute-noargs');
    t.end();
});

test('happy-sql: parser: clause: execute: deallocate', (t) => {
    t.transform('deallocate');
    t.end();
});

test('happy-sql: parser: clause: execute: deallocate-all', (t) => {
    t.transform('deallocate-all');
    t.end();
});

test('happy-sql: parser: clause: execute: prepare', (t) => {
    t.transform('prepare');
    t.end();
});

test('happy-sql: parser: clause: execute: prepare-params', (t) => {
    t.transform('prepare-params');
    t.end();
});

test('happy-sql: parser: clause: execute: prepare-delete', (t) => {
    t.transform('prepare-delete');
    t.end();
});

test('happy-sql: parser: clause: execute: prepare-insert', (t) => {
    t.transform('prepare-insert');
    t.end();
});

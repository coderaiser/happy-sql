import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: alter-function: alter-function-rename', (t) => {
    t.transform('alter-function-rename');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-owner', (t) => {
    t.transform('alter-function-owner');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-set-schema', (t) => {
    t.transform('alter-function-set-schema');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-procedure-rename', (t) => {
    t.transform('alter-procedure-rename');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-procedure-owner', (t) => {
    t.transform('alter-procedure-owner');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-procedure-set-schema', (t) => {
    t.transform('alter-procedure-set-schema');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-volatile', (t) => {
    t.transform('alter-function-volatile');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-stable', (t) => {
    t.transform('alter-function-stable');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-immutable', (t) => {
    t.transform('alter-function-immutable');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-leakproof', (t) => {
    t.transform('alter-function-leakproof');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-not-leakproof', (t) => {
    t.transform('alter-function-not-leakproof');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-called-on-null-input', (t) => {
    t.transform('alter-function-called-on-null-input');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-returns-null-on-null-input', (t) => {
    t.transform('alter-function-returns-null-on-null-input');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-strict', (t) => {
    t.transform('alter-function-strict');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-parallel-safe', (t) => {
    t.transform('alter-function-parallel-safe');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-parallel-unsafe', (t) => {
    t.transform('alter-function-parallel-unsafe');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-parallel-restricted', (t) => {
    t.transform('alter-function-parallel-restricted');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-security-definer', (t) => {
    t.transform('alter-function-security-definer');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-security-invoker', (t) => {
    t.transform('alter-function-security-invoker');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-cost', (t) => {
    t.transform('alter-function-cost');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-rows', (t) => {
    t.transform('alter-function-rows');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-function-support', (t) => {
    t.transform('alter-function-support');
    t.end();
});

test('happy-sql: printer: clause: alter-function: alter-procedure-security-definer', (t) => {
    t.transform('alter-procedure-security-definer');
    t.end();
});

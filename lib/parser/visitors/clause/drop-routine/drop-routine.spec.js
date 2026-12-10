import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: drop-function', (t) => {
    t.transform('drop-function');
    t.end();
});

test('happy-sql: parser: clause: drop-procedure', (t) => {
    t.transform('drop-procedure');
    t.end();
});

test('happy-sql: parser: clause: drop-function-many', (t) => {
    t.transform('drop-function-many');
    t.end();
});

test('happy-sql: parser: clause: drop-function-no-params', (t) => {
    t.transform('drop-function-no-params');
    t.end();
});

test('happy-sql: parser: clause: drop-function-array', (t) => {
    t.transform('drop-function-array');
    t.end();
});

test('happy-sql: parser: clause: drop-function-sized', (t) => {
    t.transform('drop-function-sized');
    t.end();
});

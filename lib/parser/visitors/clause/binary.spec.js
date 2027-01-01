import {tryCatch} from 'try-catch';
import {createTest} from '#parser/test';
import {convertSqlToJs} from '#happy-sql';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: binary: unknown operator throws', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'SELECT * FROM t WHERE a <-> b');
    
    t.equal(error.message, 'operator "<->" not supported yet');
    t.end();
});

test('happy-sql: parser: binary: json-arrow', (t) => {
    t.transform('json-arrow');
    t.end();
});

test('happy-sql: parser: binary: json-double-arrow', (t) => {
    t.transform('json-double-arrow');
    t.end();
});

test('happy-sql: parser: binary: json-path', (t) => {
    t.transform('json-path');
    t.end();
});

test('happy-sql: parser: binary: json-path-text', (t) => {
    t.transform('json-path-text');
    t.end();
});

test('happy-sql: parser: binary: json-has-key', (t) => {
    t.transform('json-has-key');
    t.end();
});

test('happy-sql: parser: binary: json-has-any-key', (t) => {
    t.transform('json-has-any-key');
    t.end();
});

test('happy-sql: parser: binary: json-has-all-keys', (t) => {
    t.transform('json-has-all-keys');
    t.end();
});

test('happy-sql: parser: binary: json-key-exists', (t) => {
    t.transform('json-key-exists');
    t.end();
});

test('happy-sql: parser: binary: json-contains', (t) => {
    t.transform('json-contains');
    t.end();
});

test('happy-sql: parser: binary: json-contained-by', (t) => {
    t.transform('json-contained-by');
    t.end();
});

test('happy-sql: parser: binary: like-escape', (t) => {
    t.transform('like-escape');
    t.end();
});

test('happy-sql: parser: binary: pg-cast', (t) => {
    t.transform('pg-cast');
    t.end();
});

test('happy-sql: parser: binary: collate', (t) => {
    t.transform('collate');
    t.end();
});

test('happy-sql: parser: binary: tuple-compare', (t) => {
    t.transform('tuple-compare');
    t.end();
});

test('happy-sql: parser: binary: tuple-compare-sqlite', (t) => {
    t.transform('tuple-compare-sqlite');
    t.end();
});

test('happy-sql: parser: binary: tuple-in-subquery', (t) => {
    t.transform('tuple-in-subquery');
    t.end();
});

test('happy-sql: parser: binary: paren-compare', (t) => {
    t.transform('paren-compare');
    t.end();
});

test('happy-sql: parser: binary: regex-match', (t) => {
    t.transform('regex-match');
    t.end();
});

test('happy-sql: parser: binary: regex-not-match', (t) => {
    t.transform('regex-not-match');
    t.end();
});

test('happy-sql: parser: binary: regex-imatch', (t) => {
    t.transform('regex-imatch');
    t.end();
});

test('happy-sql: parser: binary: regex-not-imatch', (t) => {
    t.transform('regex-not-imatch');
    t.end();
});

test('happy-sql: parser: binary: text-search-match', (t) => {
    t.transform('text-search-match');
    t.end();
});

test('happy-sql: parser: binary: array-overlap', (t) => {
    t.transform('array-overlap');
    t.end();
});

test('happy-sql: parser: binary: current-user-no-parens', (t) => {
    t.transform('current-user-no-parens');
    t.end();
});

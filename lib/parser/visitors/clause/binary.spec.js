import {tryCatch} from 'try-catch';
import {createTest} from '#parser/test';
import {convertSqlToJs} from '#happy-sql';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: binary: unknown operator throws', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'SELECT * FROM t WHERE a <-> b');
    
    t.equal(error.message, 'operator "<->" not supported yet');
    t.end();
});

for (const name of [
    'json-arrow',
    'json-double-arrow',
    'json-path',
    'json-path-text',
    'json-has-key',
    'json-has-any-key',
    'json-has-all-keys',
    'json-key-exists',
    'json-contains',
    'json-contained-by',
    'like-escape',
    'pg-cast',
    'collate',
    'tuple-compare',
    'tuple-compare-sqlite',
    'tuple-in-subquery',
    'paren-compare',
    'regex-match',
    'regex-not-match',
    'regex-imatch',
    'regex-not-imatch',
    'text-search-match',
    'array-overlap',
    'current-user-no-parens',
])
    test(`happy-sql: parser: binary: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

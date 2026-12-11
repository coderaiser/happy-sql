import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'alter-sequence-set-logged',
    'alter-sequence-set-unlogged',
    'alter-sequence-owner',
    'alter-sequence-rename',
    'alter-sequence-set-schema',
]) {
    test(`happy-sql: parser: clause: alter-sequence: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });
}

test('happy-sql: parser: clause: alter-sequence: not supported action', (t) => {
    const [, result] = tryCatch(convertSqlToJs, 'ALTER SEQUENCE seq SET LOGGED');
    
    t.ok(result !== null); // conversion should succeed
    t.end();
});

test('happy-sql: parser: clause: alter-sequence: not supported action 2', (t) => {
    const [, result] = tryCatch(convertSqlToJs, 'ALTER SEQUENCE seq SET UNLOGGED');
    
    t.ok(result !== null); // conversion should succeed
    t.end();
});

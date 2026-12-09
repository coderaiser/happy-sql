import {tryCatch} from 'try-catch';
import {createTest} from '#parser/test';
import {convertSqlToJs} from '#happy-sql';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: vacuum', (t) => {
    t.transform('vacuum');
    t.end();
});

test('happy-sql: parser: clause: vacuum-into', (t) => {
    t.transform('vacuum-into');
    t.end();
});

test('happy-sql: parser: clause: vacuum: tables', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'VACUUM users');
    
    t.equal(error.message, 'vacuum_table_stmt with schema or tables not supported yet');
    t.end();
});

test('happy-sql: parser: clause: vacuum: schema', (t) => {
    const [error] = tryCatch(convertSqlToJs, `VACUUM main INTO 'backup.db'`);
    
    t.equal(error.message, 'vacuum_database_stmt with schema or tables not supported yet');
    t.end();
});

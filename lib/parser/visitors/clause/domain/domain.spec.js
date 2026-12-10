import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: create-domain', (t) => {
    t.transform('create-domain');
    t.end();
});

test('happy-sql: parser: clause: drop-domain', (t) => {
    t.transform('drop-domain');
    t.end();
});

test('happy-sql: parser: clause: create-domain-custom-type', (t) => {
    t.transform('create-domain-custom-type');
    t.end();
});

test('happy-sql: parser: clause: create-domain: not check constraint', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'CREATE DOMAIN d AS int NOT NULL');
    
    t.equal(error.message, 'constraint_not_null not supported yet');
    t.end();
});

test('happy-sql: parser: clause: create-domain-sized', (t) => {
    t.transform('create-domain-sized');
    t.end();
});

test('happy-sql: parser: clause: create-domain-array', (t) => {
    t.transform('create-domain-array');
    t.end();
});

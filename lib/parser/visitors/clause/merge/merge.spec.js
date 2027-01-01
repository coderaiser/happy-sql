import {parse} from 'sql-parser-cst';
import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {convertMerge} from '#parser/clause/merge';
import {createTest} from '#parser/test';

const isMergeWhenClause = ({type}) => type === 'merge_when_clause';
const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: merge', (t) => {
    t.transform('merge');
    t.end();
});

test('happy-sql: parser: clause: merge-delete-nothing', (t) => {
    t.transform('merge-delete-nothing');
    t.end();
});

test('happy-sql: parser: clause: merge-values-rows', (t) => {
    t.transform('merge-values-rows');
    t.end();
});

test('happy-sql: parser: clause: merge-insert-no-columns', (t) => {
    t.transform('merge-insert-no-columns');
    t.end();
});

test('happy-sql: parser: clause: merge-insert-one-column', (t) => {
    t.transform('merge-insert-one-column');
    t.end();
});

test('happy-sql: parser: clause: merge-insert-default', (t) => {
    t.transform('merge-insert-default');
    t.end();
});

test('happy-sql: parser: clause: merge-when-condition', (t) => {
    t.transform('merge-when-condition');
    t.end();
});

test('happy-sql: parser: clause: merge-returning', (t) => {
    t.transform('merge-returning');
    t.end();
});

test('happy-sql: parser: clause: merge-alias-table', (t) => {
    t.transform('merge-alias-table');
    t.end();
});

test('happy-sql: parser: clause: merge-derived-source', (t) => {
    t.transform('merge-derived-source');
    t.end();
});

test('happy-sql: parser: clause: merge: subquery without values', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'MERGE INTO t USING (SELECT 1) AS s ON t.id = s.id WHEN MATCHED THEN DO NOTHING');
    
    t.equal(error.message, 'MERGE USING subquery without VALUES not supported yet');
    t.end();
});

const createMerge = (action) => {
    const [stmt] = parse('MERGE INTO t USING s ON t.id = s.id WHEN MATCHED THEN DO NOTHING', {
        dialect: 'postgresql',
    }).statements;
    
    const whenClause = stmt.clauses.find(isMergeWhenClause);
    
    whenClause.action = action;
    
    return stmt;
};

test('happy-sql: parser: clause: merge: insert without values', (t) => {
    const [error] = tryCatch(convertMerge, createMerge({
        type: 'merge_action_insert',
        clauses: [],
    }));
    
    t.equal(error.message, 'MERGE WHEN NOT MATCHED INSERT without VALUES not supported yet');
    t.end();
});

test('happy-sql: parser: clause: merge: unknown action', (t) => {
    const [error] = tryCatch(convertMerge, createMerge({
        type: 'merge_action_unknown',
    }));
    
    t.equal(error.message, 'merge_action_unknown not supported yet');
    t.end();
});

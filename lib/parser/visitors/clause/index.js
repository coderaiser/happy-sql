import {types} from '@putout/babel';
import {convertSelect} from '#parser/clause/select';
import {convertInsert} from '#parser/clause/insert';
import {convertUpdate} from '#parser/clause/update';
import {convertDelete} from '#parser/clause/delete';
import {convertWithNamed} from '#parser/clause/with-named';
import {convertCreateTable} from '#parser/clause/create-table';
import {convertCreateIndex} from '#parser/clause/create-index';
import {convertCreateSequence} from '#parser/clause/create-sequence';
import {convertAlterTable} from '#parser/clause/alter-table';
import {convertDropTable} from '#parser/clause/drop-table';
import {convertDropIndex} from '#parser/clause/drop-index';
import {convertPragma} from '#parser/clause/pragma';
import {convertAttach} from '#parser/clause/attach';
import {convertExplain} from '#parser/clause/explain';
import {
    convertSetParam,
    convertShowParam,
} from '#parser/clause/set-param';
import {convertCreateFunction} from '#parser/clause/create-function';
import {convertCreateTrigger} from '#parser/clause/create-trigger';
import {convertCreateView} from '#parser/clause/create-view';
import {convertDropView} from '#parser/clause/drop-view';
import {convertCreateExtension} from '#parser/clause/create-extension';
import {convertCreateSchema} from '#parser/clause/create-schema';
import {convertGrant} from '#parser/clause/grant';
import {convertMerge} from '#parser/clause/merge';
import {convertUnion} from '#parser/clause/union';
import {findClause} from '#parser/clause/find';
import {convertMemberExpr} from '#parser/clause/operand';
import {
    convertBegin,
    convertCommit,
    convertRollback,
    convertSavepoint,
} from '#parser/clause/transaction';

const {
    identifier,
    callExpression,
    stringLiteral,
} = types;

const isMemberExpr = ({type}) => type === 'member_expr';

const convertTableName = (table) => {
    if (isMemberExpr(table))
        return convertMemberExpr(table);
    
    return identifier(table.name);
};

export const convertClause = (stmt) => {
    const {type} = stmt;
    const visitor = clauseVisitors[type];
    
    if (visitor)
        return visitor(stmt);
    
    throw Error(`${type} not supported yet`);
};

const convertInsertOrNamed = (stmt) => {
    const {clauses} = stmt;
    
    if (findClause(clauses, 'with_clause'))
        return convertWithNamed(stmt);
    
    return convertInsert(stmt);
};

const convertSelectOrNamed = (stmt) => {
    const {clauses} = stmt;
    
    if (findClause(clauses, 'with_clause'))
        return convertWithNamed(stmt);
    
    return convertSelect(stmt);
};

const getAnalyzeTables = ({tables}) => {
    if (!tables)
        return [];
    
    return tables.items.map(({table}) => table);
};

const convertVacuum = ({type, schema, tables, into}) => {
    if (schema || tables)
        throw Error(`${type} with schema or tables not supported yet`);
    
    return callExpression(identifier('vacuum'), into ? [
        stringLiteral(into.file.value),
    ] : []);
};

const clauseVisitors = {
    select_stmt: convertSelectOrNamed,
    insert_stmt: convertInsertOrNamed,
    update_stmt: convertUpdate,
    delete_stmt: convertDelete,
    create_table_stmt: convertCreateTable,
    create_sequence_stmt: convertCreateSequence,
    alter_table_stmt: convertAlterTable,
    start_transaction_stmt: convertBegin,
    commit_transaction_stmt: convertCommit,
    rollback_transaction_stmt: convertRollback,
    savepoint_stmt: convertSavepoint,
    compound_select_stmt: convertUnion,
    drop_table_stmt: convertDropTable,
    drop_index_stmt: convertDropIndex,
    pragma_stmt: convertPragma,
    attach_database_stmt: convertAttach,
    create_index_stmt: convertCreateIndex,
    vacuum_table_stmt: convertVacuum,
    vacuum_database_stmt: convertVacuum,
    truncate_stmt: ({tables}) => {
        const args = [];
        
        for (const table of tables.items)
            args.push(convertTableName(table));
        
        return callExpression(identifier('truncate'), args);
    },
    detach_database_stmt: ({schema}) => callExpression(identifier('detach'), [
        identifier(schema.name),
    ]),
    explain_stmt: convertExplain,
    set_parameter_stmt: convertSetParam,
    show_parameter_stmt: convertShowParam,
    create_function_stmt: convertCreateFunction,
    create_trigger_stmt: convertCreateTrigger,
    create_view_stmt: convertCreateView,
    drop_view_stmt: convertDropView,
    create_extension_stmt: convertCreateExtension,
    create_schema_stmt: convertCreateSchema,
    grant_privilege_stmt: convertGrant,
    merge_stmt: convertMerge,
    reindex_stmt: (stmt) => callExpression(identifier('reindex'), stmt.name ? [
        identifier(stmt.name.name),
    ] : []),
    analyze_stmt: (stmt) => {
        const args = [];
        
        for (const table of getAnalyzeTables(stmt))
            args.push(convertTableName(table));
        
        return callExpression(identifier('analyze'), args);
    },
    release_savepoint_stmt: ({savepoint}) => callExpression(identifier('releaseSavepoint'), [
        identifier(savepoint.name),
    ]),
    do_stmt: (stmt) => callExpression(identifier('doBlock'), [
        stringLiteral(stmt.body.value),
    ]),
};

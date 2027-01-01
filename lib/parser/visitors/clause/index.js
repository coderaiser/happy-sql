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
    convertResetParam,
} from '#parser/clause/set-param';
import {
    convertCreateRole,
    convertDropRole,
    convertAlterRole,
    convertSetRole,
} from '#parser/clause/role';
import {
    convertCreateDomain,
    convertDropDomain,
} from '#parser/clause/domain';
import {
    convertCreatePolicy,
    convertDropPolicy,
} from '#parser/clause/policy';
import {
    convertExecute,
    convertDeallocate,
    convertPrepare,
} from '#parser/clause/execute';
import {
    convertDropFunction,
    convertDropProcedure,
} from '#parser/clause/drop-routine';
import {
    convertAlterFunction,
    convertAlterProcedure,
} from '#parser/clause/alter-function';
import {convertAlterSequence} from '#parser/clause/alter-sequence';
import {convertAlterView} from '#parser/clause/alter-view';
import {convertCreateFunction} from '#parser/clause/create-function';
import {convertCreateTrigger} from '#parser/clause/create-trigger';
import {convertCreateView} from '#parser/clause/create-view';
import {convertDropView} from '#parser/clause/drop-view';
import {convertCreateExtension} from '#parser/clause/create-extension';
import {convertCreateSchema} from '#parser/clause/create-schema';
import {convertMerge} from '#parser/clause/merge';
import {convertComment} from '#parser/clause/comment';
import {convertCall} from '#parser/clause/call';
import {convertRefreshMaterializedView} from '#parser/clause/refresh-materialized-view';
import {
    convertCreateType,
    convertDropType,
    convertAlterType,
} from '#parser/clause/create-type';
import {convertUnion} from '#parser/clause/union';
import {findClause} from '#parser/clause/find';
import {convertMemberExpr} from '#parser/clause/operand';
import {
    convertGrant,
    convertGrantRole,
    convertRevokeRole,
    convertRevokePrivilege,
} from '#parser/clause/grant';
import {
    convertBegin,
    convertCommit,
    convertRollback,
    convertSavepoint,
} from '#parser/clause/transaction';

const getTable = ({table}) => table;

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
    
    return tables.items.map(getTable);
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
    reset_parameter_stmt: convertResetParam,
    create_role_stmt: convertCreateRole,
    drop_role_stmt: convertDropRole,
    alter_role_stmt: convertAlterRole,
    set_role_stmt: convertSetRole,
    create_domain_stmt: convertCreateDomain,
    drop_domain_stmt: convertDropDomain,
    create_policy_stmt: convertCreatePolicy,
    drop_policy_stmt: convertDropPolicy,
    execute_stmt: convertExecute,
    deallocate_stmt: convertDeallocate,
    prepare_stmt: convertPrepare,
    drop_function_stmt: convertDropFunction,
    alter_function_stmt: convertAlterFunction,
    alter_procedure_stmt: convertAlterProcedure,
    alter_sequence_stmt: convertAlterSequence,
    alter_view_stmt: convertAlterView,
    drop_procedure_stmt: convertDropProcedure,
    create_function_stmt: convertCreateFunction,
    create_trigger_stmt: convertCreateTrigger,
    create_view_stmt: convertCreateView,
    drop_view_stmt: convertDropView,
    create_extension_stmt: convertCreateExtension,
    create_schema_stmt: convertCreateSchema,
    grant_privilege_stmt: convertGrant,
    grant_role_stmt: convertGrantRole,
    revoke_role_stmt: convertRevokeRole,
    revoke_privilege_stmt: convertRevokePrivilege,
    merge_stmt: convertMerge,
    comment_stmt: convertComment,
    call_stmt: convertCall,
    refresh_materialized_view_stmt: convertRefreshMaterializedView,
    create_type_stmt: convertCreateType,
    drop_type_stmt: convertDropType,
    alter_type_stmt: convertAlterType,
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

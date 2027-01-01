import {types} from '@putout/babel';
import {convertOperand} from '#parser/clause/operand';
import {convertCondition} from '#parser/clause/where';
import {convertSet} from '#parser/clause/set';
import {convertReturning} from '#parser/clause/returning';
import {findClause} from '#parser/clause/find';

const isMergeWhenClause = ({type}) => type === 'merge_when_clause';
const getStringToIdentifier = ({name}) => identifier(name);

const {
    identifier,
    callExpression,
    arrayExpression,
    stringLiteral,
    tsAsExpression,
    tsLiteralType,
} = types;

const isAlias = ({type}) => type === 'alias';
const isParenExpr = ({type}) => type === 'paren_expr';
const isSelectStmt = ({type}) => type === 'select_stmt';

const convertRowItems = (paren) => {
    const args = [];
    
    for (const item of paren.expr.items)
        args.push(convertOperand(item));
    
    return args;
};

const convertRow = (paren) => callExpression(identifier('row'), convertRowItems(paren));

const convertValuesClause = (vc) => {
    const rows = vc.values.items;
    
    if (rows.length === 1)
        return callExpression(identifier('values'), convertRowItems(rows[0]));
    
    const rowArgs = [];
    
    for (const row of rows)
        rowArgs.push(convertRow(row));
    
    return callExpression(identifier('values'), rowArgs);
};

const convertSourceExpr = (expr) => {
    if (isParenExpr(expr) && isSelectStmt(expr.expr)) {
        const vc = findClause(expr.expr.clauses, 'values_clause');
        
        if (vc)
            return convertValuesClause(vc);
        
        throw Error('MERGE USING subquery without VALUES not supported yet');
    }
    
    return identifier(expr.name);
};

const convertColumnAliases = (columnAliases) => {
    if (!columnAliases)
        return [];
    
    return columnAliases.expr.items.map(getStringToIdentifier);
};

const convertTarget = (target) => {
    if (!isAlias(target))
        return identifier(target.name);
    
    return tsAsExpression(identifier(target.expr.name), tsLiteralType(stringLiteral(target.alias.name)));
};

const convertSource = (source) => {
    if (!isAlias(source))
        return convertSourceExpr(source);
    
    const inner = convertSourceExpr(source.expr);
    const colArgs = convertColumnAliases(source.columnAliases);
    
    return callExpression(identifier('as'), [inner, stringLiteral(source.alias.name), ...colArgs]);
};

const colsToArg = (cols) => {
    if (cols.length === 1)
        return identifier(cols[0].name);
    
    return arrayExpression(cols.map(getStringToIdentifier));
};

const ACTION_MAP = {
    merge_action_do_nothing: () => callExpression(identifier('doNothing'), []),
    merge_action_delete: () => callExpression(identifier('deleteRow'), []),
    merge_action_update: (action) => convertSet(action.set),
    merge_action_insert: (action) => {
        const vc = findClause(action.clauses, 'values_clause');
        const dc = findClause(action.clauses, 'default_values');
        
        if (dc)
            return callExpression(identifier('mergeInsert'), [
                callExpression(identifier('defaultValues'), []),
            ]);
        
        if (!vc)
            throw Error('MERGE WHEN NOT MATCHED INSERT without VALUES not supported yet');
        
        const source = convertValuesClause(vc);
        
        if (!action.columns)
            return callExpression(identifier('mergeInsert'), [source]);
        
        const cols = action.columns.expr.items;
        
        return callExpression(identifier('mergeInsert'), [
            colsToArg(cols),
            source,
        ]);
    },
};

const convertAction = (action) => {
    const convert = ACTION_MAP[action.type];
    
    if (!convert)
        throw Error(`${action.type} not supported yet`);
    
    return convert(action);
};

const isNotMatched = (matchedKw) => Array.isArray(matchedKw);

const convertWhenClause = (whenClause) => {
    const {
        matchedKw,
        condition,
        action,
    } = whenClause;
    
    const name = isNotMatched(matchedKw) ? 'whenNotMatched' : 'whenMatched';
    
    const args = [
        convertAction(action),
    ];
    
    if (condition)
        args.push(convertCondition(condition.expr));
    
    return callExpression(identifier(name), args);
};

export const convertMerge = ({clauses}) => {
    const mergeClause = findClause(clauses, 'merge_clause');
    const whenClauses = clauses.filter(isMergeWhenClause);
    const returningClause = findClause(clauses, 'returning_clause');
    
    const args = [
        convertTarget(mergeClause.target),
        convertSource(mergeClause.source),
        callExpression(identifier('on'), [
            convertCondition(mergeClause.condition),
        ]),
        ...whenClauses.map(convertWhenClause),
        returningClause && convertReturning(returningClause),
    ].filter(Boolean);
    
    return callExpression(identifier('merge'), args);
};

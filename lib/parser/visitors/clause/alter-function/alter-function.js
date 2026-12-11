import {types} from '@putout/babel';
import {convertSignature} from '#parser/clause/drop-routine';
import {
    convertSetParam,
    convertResetParam,
} from '#parser/clause/set-param';

const {isArray} = Array;
const maybeArray = (a) => isArray(a) ? a : [a];

const {
    identifier,
    callExpression,
    stringLiteral,
    numericLiteral,
} = types;

const convertRename = ({newName}) => callExpression(identifier('renameTo'), [
    identifier(newName.name),
]);

const convertOwner = ({owner}) => callExpression(identifier('ownerTo'), [
    identifier(owner.name),
]);

const convertSchema = ({schema}) => callExpression(identifier('setSchema'), [
    identifier(schema.name),
]);

const convertRenameColumn = ({oldName, newName}) => callExpression(identifier('renameColumn'), [
    identifier(oldName.name),
    identifier(newName.name),
]);

const convertBehavior = ({behaviorKw}) => {
    const keywords = maybeArray(behaviorKw);
    const names = [];
    
    for (const {name} of keywords) {
        names.push(name);
    }
    
    const joined = names.join('_');
    
    switch(joined) {
    case 'VOLATILE':
        return callExpression(identifier('volatile'), []);
    
    case 'STABLE':
        return callExpression(identifier('stable'), []);
    
    case 'IMMUTABLE':
        return callExpression(identifier('immutable'), []);
    
    case 'LEAKPROOF':
        return callExpression(identifier('leakproof'), []);
    
    case 'NOT_LEAKPROOF':
        return callExpression(identifier('notLeakproof'), []);
    
    case 'CALLED_ON_NULL_INPUT':
        return callExpression(identifier('calledOnNullInput'), []);
    
    case 'RETURNS_NULL_ON_NULL_INPUT':
        return callExpression(identifier('returnsNullOnNullInput'), []);
    
    case 'STRICT':
        return callExpression(identifier('strict'), []);
    
    case 'PARALLEL_SAFE':
        return callExpression(identifier('parallelSafe'), []);
    
    case 'PARALLEL_UNSAFE':
        return callExpression(identifier('parallelUnsafe'), []);
    
    case 'PARALLEL_RESTRICTED':
        return callExpression(identifier('parallelRestricted'), []);
    
    default:
        throw Error(`${joined} not supported yet`);
    }
};

const convertSecurity = ({securityKw}) => {
    const [, mode] = securityKw;
    
    return callExpression(identifier('security'), [
        stringLiteral(mode.name),
    ]);
};

const convertCost = ({cost}) => callExpression(identifier('cost'), [
    numericLiteral(cost.value),
]);

const convertRows = ({rows}) => callExpression(identifier('rows'), [
    numericLiteral(rows.value),
]);

const convertSupport = ({name}) => callExpression(identifier('support'), [
    identifier(name.name),
]);

const ACTION_CONVERTERS = {
    alter_action_rename_column: convertRenameColumn,
    alter_action_rename: convertRename,
    alter_action_owner_to: convertOwner,
    alter_action_set_schema: convertSchema,
    alter_action_set_logged: () => callExpression(identifier('setLogged'), []),
    alter_action_set_unlogged: () => callExpression(identifier('setUnlogged'), []),
    function_behavior_clause: convertBehavior,
    function_security_clause: convertSecurity,
    function_cost_clause: convertCost,
    function_rows_clause: convertRows,
    function_support_clause: convertSupport,
    set_parameter_clause: convertSetParam,
    set_parameter_from_current_clause: ({name}) => callExpression(identifier('setParam'), [
        identifier(name.name),
    ]),
    reset_parameter_clause: convertResetParam,
};

export const convertAction = (action) => {
    const convert = ACTION_CONVERTERS[action.type];
    
    if (!convert)
        throw Error(`${action.type} not supported yet`);
    
    return convert(action);
};

const createConvertAlter = (name) => ({signature, actions}) => callExpression(identifier(name), [
    convertSignature(signature),
    ...actions.map(convertAction),
]);

export const convertAlterFunction = createConvertAlter('alterFunction');
export const convertAlterProcedure = createConvertAlter('alterProcedure');

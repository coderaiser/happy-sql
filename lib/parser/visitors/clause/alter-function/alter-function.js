import {types} from '@putout/babel';
import {convertSignature} from '#parser/clause/drop-routine';

const {identifier, callExpression} = types;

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

const ACTION_CONVERTERS = {
    alter_action_rename_column: convertRenameColumn,
    alter_action_rename: convertRename,
    alter_action_owner_to: convertOwner,
    alter_action_set_schema: convertSchema,
    alter_action_set_logged: () => callExpression(identifier('setLogged'), []),
    alter_action_set_unlogged: () => callExpression(identifier('setUnlogged'), []),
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

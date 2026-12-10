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

const ACTION_CONVERTERS = {
    alter_action_rename: convertRename,
    alter_action_owner_to: convertOwner,
    alter_action_set_schema: convertSchema,
};

const convertAction = (action) => {
    const convert = ACTION_CONVERTERS[action.type];
    
    if (!convert)
        throw Error(`${action.type} not supported yet`);
    
    return convert(action);
};

export const convertAlterFunction = ({signature, actions}) => callExpression(identifier('alterFunction'), [
    convertSignature(signature),
    ...actions.map(convertAction),
]);

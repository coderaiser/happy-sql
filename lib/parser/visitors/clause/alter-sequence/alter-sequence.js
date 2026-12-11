import {types} from '@putout/babel';
import {convertAction} from '#parser/clause/alter-function';

const {identifier, callExpression} = types;

const convertRename = ({newName}) => callExpression(identifier('rename'), [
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
    alter_action_set_logged: () => callExpression(identifier('setLogged'), []),
    alter_action_set_unlogged: () => callExpression(identifier('setUnlogged'), []),
};

export const convertAlterSequence = ({sequence, actions}) => {
    const args = [identifier(sequence.name)];
    
    for (const action of actions)
        args.push(convertAction(action));
    
    return callExpression(identifier('alterSequence'), args);
};
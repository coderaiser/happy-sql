import {types} from '@putout/babel';
import {convertAction} from '#parser/clause/alter-function';

const {identifier, callExpression} = types;

export const convertAlterSequence = ({sequence, actions}) => {
    const args = [
        identifier(sequence.name),
    ];
    
    for (const action of actions)
        args.push(convertAction(action));
    
    return callExpression(identifier('alterSequence'), args);
};

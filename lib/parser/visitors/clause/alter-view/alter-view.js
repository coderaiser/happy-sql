import {types} from '@putout/babel';
import {convertAction} from '#parser/clause/alter-function';

const {identifier, callExpression} = types;

export const convertAlterView = ({ifExistsKw, name, actions}) => {
    const args = [];
    
    if (ifExistsKw)
        args.push(callExpression(identifier('ifExists'), []));
    
    args.push(identifier(name.name));
    
    for (const action of actions.items)
        args.push(convertAction(action));
    
    return callExpression(identifier('alterView'), args);
};

import {types} from '@putout/babel';
import {convertOperand} from '#parser/clause/operand';

const {identifier, callExpression} = types;

const getArgItems = (func) => {
    if (!func.args || !func.args.expr.args)
        return [];
    
    return func.args.expr.args.items;
};

export const convertCall = ({func}) => {
    const items = getArgItems(func);
    
    return callExpression(identifier('call'), [
        callExpression(identifier(func.name.name), items.map(convertOperand)),
    ]);
};

import {types} from '@putout/babel';
import {convertOperand} from '#parser/clause/operand';

const {identifier, callExpression} = types;

export const convertExecute = ({name, args}) => {
    const items = args ? args.expr.items : [];
    
    return callExpression(identifier('executePrepared'), [
        identifier(name.name),
        ...items.map(convertOperand),
    ]);
};

const isDeallocateAll = ({type}) => type === 'deallocate_all';

export const convertDeallocate = ({name}) => {
    if (isDeallocateAll(name))
        return callExpression(identifier('deallocate'), [
            identifier('ALL'),
        ]);
    
    return callExpression(identifier('deallocate'), [
        identifier(name.name),
    ]);
};

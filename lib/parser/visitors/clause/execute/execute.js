import {types} from '@putout/babel';
import {convertOperand} from '#parser/clause/operand';
import {convertClause} from '#parser/clause';
import {convertDataType} from '../data-type/data-type.js';

const {
    identifier,
    callExpression,
    arrayExpression,
} = types;

const convertParams = ({expr}) => {
    const elements = [];
    
    for (const dataType of expr.items)
        elements.push(convertDataType(dataType));
    
    return arrayExpression(elements);
};

export const convertPrepare = ({name, params, source}) => {
    const args = [
        identifier(name.name),
    ];
    
    if (params)
        args.push(convertParams(params));
    
    args.push(convertClause(source.expr));
    
    return callExpression(identifier('prepare'), args);
};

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

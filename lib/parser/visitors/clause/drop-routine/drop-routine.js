import {types} from '@putout/babel';
import {convertDataType} from '../data-type/data-type.js';

const {identifier, callExpression} = types;

const convertParam = (param) => convertDataType(param.dataType);

export const convertSignature = ({name, params}) => {
    const items = params ? params.expr.items : [];
    
    return callExpression(identifier(name.name), items.map(convertParam));
};

export const convertDropFunction = ({signatures}) => callExpression(identifier('dropFunction'), signatures.items.map(convertSignature));

export const convertDropProcedure = ({signatures}) => callExpression(identifier('dropProcedure'), signatures.items.map(convertSignature));

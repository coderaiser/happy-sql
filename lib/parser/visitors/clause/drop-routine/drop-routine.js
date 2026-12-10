import {types} from '@putout/babel';

const {identifier, callExpression} = types;

const getDataTypeName = (dataType) => {
    if (dataType.type === 'data_type_name')
        return dataType.name.name;
    
    return dataType.name;
};

const convertParam = (param) => identifier(getDataTypeName(param.dataType));

const convertSignature = ({name, params}) => {
    const items = params ? params.expr.items : [];
    
    return callExpression(identifier(name.name), items.map(convertParam));
};

export const convertDropFunction = ({signatures}) => callExpression(identifier('dropFunction'), signatures.items.map(convertSignature));

export const convertDropProcedure = ({signatures}) => callExpression(identifier('dropProcedure'), signatures.items.map(convertSignature));

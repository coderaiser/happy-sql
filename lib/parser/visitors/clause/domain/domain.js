import {types} from '@putout/babel';
import {convertBinary} from '#parser/clause/binary';

const {identifier, callExpression} = types;

const isCheck = ({type}) => type === 'constraint_check';

const convertConstraint = (constraint) => {
    if (!isCheck(constraint))
        throw Error(`${constraint.type} not supported yet`);
    
    return callExpression(identifier('check'), [
        convertBinary(constraint.expr.expr),
    ]);
};

const getDataTypeName = (dataType) => {
    if (dataType.type === 'data_type_name')
        return dataType.name.name;
    
    return dataType.name;
};

export const convertCreateDomain = ({name, dataType, constraints}) => callExpression(identifier('createDomain'), [
    identifier(name.name),
    identifier(getDataTypeName(dataType)),
    ...constraints.map(convertConstraint),
]);

export const convertDropDomain = ({domains}) => callExpression(identifier('dropDomain'), domains.items.map(({name}) => identifier(name)));

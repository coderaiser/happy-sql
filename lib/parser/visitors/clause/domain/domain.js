import {types} from '@putout/babel';
import {convertBinary} from '#parser/clause/binary';
import {convertDataType} from '../data-type/data-type.js';

const getNameToIdentifier = ({name}) => identifier(name);
const {identifier, callExpression} = types;

const isCheck = ({type}) => type === 'constraint_check';

const convertConstraint = (constraint) => {
    if (!isCheck(constraint))
        throw Error(`${constraint.type} not supported yet`);
    
    return callExpression(identifier('check'), [
        convertBinary(constraint.expr.expr),
    ]);
};

export const convertCreateDomain = ({name, dataType, constraints}) => callExpression(identifier('createDomain'), [
    identifier(name.name),
    convertDataType(dataType),
    ...constraints.map(convertConstraint),
]);

export const convertDropDomain = ({domains}) => callExpression(identifier('dropDomain'), domains.items.map(getNameToIdentifier));

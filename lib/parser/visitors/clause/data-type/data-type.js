import {types} from '@putout/babel';
import {convertOperand} from '#parser/clause/operand';

const {identifier, callExpression} = types;

const isNamed = ({type}) => type === 'data_type_name';
const isArray = ({type}) => type === 'array_data_type';

const getName = (dataType) => {
    if (isNamed(dataType))
        return dataType.name.name;
    
    return dataType.name;
};

export const convertDataType = (dataType) => {
    if (isArray(dataType))
        return callExpression(identifier('arrayType'), [
            convertDataType(dataType.dataType),
        ]);
    
    if (dataType.type === 'modified_data_type')
        return callExpression(identifier(getName(dataType.dataType)), dataType.modifiers.expr.items.map(convertOperand));
    
    return identifier(getName(dataType));
};

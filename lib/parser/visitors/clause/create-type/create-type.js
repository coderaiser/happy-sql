import {types} from '@putout/babel';

const getToLabel = ({name}) => identifier(name);

const {
    identifier,
    callExpression,
    stringLiteral,
} = types;

const isEnum = ({type}) => type === 'enum_type_definition';

export const convertCreateType = ({name, definition}) => {
    if (!isEnum(definition))
        throw Error(`${definition.type} not supported yet`);
    
    const values = [];
    
    for (const {value} of definition.values.expr.items) {
        values.push(stringLiteral(value));
    }
    
    return callExpression(identifier('createType'), [
        identifier(name.name),
        callExpression(identifier('enumType'), values),
    ]);
};

export const convertDropType = ({types}) => callExpression(identifier('dropType'), types.items.map(getToLabel));

const isAddEnumValue = ({type}) => type === 'alter_action_add_enum_value';

const convertAlterTypeAction = (action) => {
    if (!isAddEnumValue(action))
        throw Error(`${action.type} not supported yet`);
    
    return callExpression(identifier('addValue'), [
        stringLiteral(action.value.value),
    ]);
};

export const convertAlterType = ({name, actions}) => callExpression(identifier('alterType'), [
    identifier(name.name),
    ...actions.items.map(convertAlterTypeAction),
]);

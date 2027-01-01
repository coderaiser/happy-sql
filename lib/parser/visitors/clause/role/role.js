import {types} from '@putout/babel';

const getToLabel = ({name}) => identifier(name);

const {
    identifier,
    callExpression,
    stringLiteral,
} = types;

const isKeywordOption = ({type}) => type === 'role_option_keyword';

const convertOption = (option) => {
    if (!isKeywordOption(option))
        throw Error(`${option.type} not supported yet`);
    
    return stringLiteral(option.kw.name);
};

export const convertCreateRole = ({name, options}) => callExpression(identifier('createRole'), [
    identifier(name.name),
    ...options.map(convertOption),
]);

export const convertDropRole = ({names}) => callExpression(identifier('dropRole'), names.items.map(getToLabel));

const isWithOptions = ({type}) => type === 'alter_action_with_role_options';

export const convertAlterRole = ({name, action}) => {
    if (!isWithOptions(action))
        throw Error(`${action.type} not supported yet`);
    
    return callExpression(identifier('alterRole'), [
        identifier(name.name),
        ...action.options.map(convertOption),
    ]);
};

export const convertSetRole = ({name}) => callExpression(identifier('setRole'), [
    identifier(name.name),
]);

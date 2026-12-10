import {types} from '@putout/babel';
import {convertMemberExpr} from '#parser/clause/operand';
import {opName} from '#parser/clause/binary';

const {
    identifier,
    callExpression,
    stringLiteral,
} = types;

const isMemberExpr = ({type}) => type === 'member_expr';

const convertName = (name) => {
    if (isMemberExpr(name))
        return convertMemberExpr(name);
    
    return identifier(name.name);
};

const KEYWORD_PROP_SKIP = new Set([
    'type',
    'name',
    'onKw',
    'tableName',
    'range',
    'leading',
    'trailing',
]);

const findKeywordProp = (target) => {
    for (const key of Object.keys(target)) {
        if (KEYWORD_PROP_SKIP.has(key))
            continue;
        
        if (key.endsWith('Kw'))
            return target[key];
    }
    
    return null;
};

export const convertComment = ({target, message}) => {
    const kw = findKeywordProp(target);
    
    if (!kw)
        throw Error(`${target.type} not supported yet`);
    
    const keywordText = opName(kw);
    
    const args = [
        stringLiteral(keywordText),
        convertName(target.name),
    ];
    
    if (target.tableName)
        args.push(convertName(target.tableName));
    
    args.push(stringLiteral(message.value));
    
    return callExpression(identifier('comment'), args);
};

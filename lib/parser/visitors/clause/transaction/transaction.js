import {types} from '@putout/babel';

const isKeywordEndsWithKw = ([key]) => key.endsWith('Kw');
const getKeywordExtraction = ([, keyword]) => keyword;
const getName = ({name}) => name;

const {
    identifier,
    callExpression,
    stringLiteral,
} = types;

const getKeywords = (node) => Object
    .entries(node)
    .filter(isKeywordEndsWithKw)
    .flatMap(getKeywordExtraction)
    .map(getName)
    .join(' ');

const getBeginModes = ({behaviorKw, modes}) => {
    if (behaviorKw)
        return [
            getKeywords({
                behaviorKw,
            }),
        ];
    
    if (modes)
        return modes.items.map(getKeywords);
    
    return [];
};

const getChain = ({chain}) => chain
    ? [
        getKeywords(chain),
    ]
    : [];

const createCall = (name, args) => callExpression(identifier(name), args.map(stringLiteral));

export const convertBegin = (stmt) => createCall('begin', getBeginModes(stmt));

export const convertCommit = (stmt) => createCall('commit', getChain(stmt));

export const convertRollback = (stmt) => {
    if (stmt.savepoint)
        return callExpression(identifier('rollbackTo'), [
            identifier(stmt.savepoint.savepoint.name),
        ]);
    
    return createCall('rollback', getChain(stmt));
};

export const convertSavepoint = (stmt) => callExpression(identifier('savepoint'), [
    identifier(stmt.savepoint.name),
]);

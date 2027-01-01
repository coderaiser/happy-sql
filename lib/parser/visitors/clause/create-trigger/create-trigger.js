import {types} from '@putout/babel';
import camelCase from 'just-camel-case';
import {convertClause} from '#parser/clause';
import {findClause} from '#parser/clause/find';
import {convertCondition} from '#parser/clause/where';
import {convertOperand} from '#parser/clause/operand';

const formatName = ({name}) => identifier(name);
const getEventNameGetter = (e) => stringLiteral(e.eventKw.name);
const getExpandColumns = () => (e) => e.columns ? e.columns.items.map(({name}) => identifier(name)) : [];
const getName = ({name}) => name;

const {
    identifier,
    callExpression,
    arrayExpression,
    stringLiteral,
} = types;

const getKeywords = (kw) => [kw]
    .flat()
    .map(getName);

const getTime = ({timeKw}) => timeKw ? getKeywords(timeKw) : ['BEFORE'];

const isOrEvent = ({operator}) => operator && operator.name === 'OR';

const flattenEvents = (event) => {
    if (!isOrEvent(event))
        return [event];
    
    return [
        ...flattenEvents(event.left),
        ...flattenEvents(event.right),
    ];
};

const convertMultiEvent = ({event, target, timeKw}) => {
    const events = flattenEvents(event);
    
    const name = camelCase(
        getTime({
            timeKw,
        }).join(' '),
    );
    
    const columns = events.flatMap(getExpandColumns());
    
    return callExpression(identifier(name), [
        callExpression(identifier('events'), events.map(getEventNameGetter)),
        identifier(target.table.name),
        ...columns,
    ]);
};

const convertEvent = ({event, target, timeKw}) => {
    if (!event.eventKw)
        return convertMultiEvent({
            event,
            target,
            timeKw,
        });
    
    const name = camelCase([
        ...getTime({
            timeKw,
        }),
        event.eventKw.name,
    ].join(' '));
    
    const args = [
        identifier(target.table.name),
    ];
    
    if (event.columns)
        args.push(...event.columns.items.map(formatName));
    
    return callExpression(identifier(name), args);
};

const convertBody = (body) => {
    if (body.type === 'execute_clause')
        return callExpression(identifier('execute'), [
            identifier(body.name.name),
            ...body.args.expr.items.map(convertOperand),
        ]);
    
    const statements = body.program.statements.filter(isStatement);
    
    return arrayExpression(statements.map(convertClause));
};

const isStatement = ({type}) => type !== 'empty';

export const convertCreateTrigger = (stmt) => {
    const args = [
        identifier(stmt.name.name),
        convertEvent(stmt),
    ];
    
    if (stmt.orReplaceKw)
        args.push(callExpression(identifier('orReplace'), []));
    
    if (stmt.ifNotExistsKw)
        args.push(callExpression(identifier('ifNotExists'), []));
    
    if (findClause(stmt.clauses, 'for_each_clause'))
        args.push(callExpression(identifier('forEachRow'), []));
    
    const whenClause = findClause(stmt.clauses, 'when_clause');
    
    if (whenClause)
        args.push(callExpression(identifier('when'), [
            convertCondition(whenClause.expr),
        ]));
    
    args.push(convertBody(stmt.body));
    
    return callExpression(identifier('createTrigger'), args);
};

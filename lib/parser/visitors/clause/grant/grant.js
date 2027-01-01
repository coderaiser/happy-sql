import {types} from '@putout/babel';

const extractId = ({name}) => identifier(name);
const {identifier, callExpression} = types;

export const convertGrant = (stmt) => {
    const privArgs = [];
    
    for (const p of stmt.privileges.items)
        privArgs.push(identifier(p.privilegeKw.name));
    
    const tableArgs = [];
    
    for (const t of stmt.resource.tables.items)
        tableArgs.push(identifier(t.name));
    
    const roleArgs = [];
    
    for (const r of stmt.roles.items)
        roleArgs.push(identifier(r.name));
    
    return callExpression(identifier('grant'), [
        callExpression(identifier('privilege'), privArgs),
        callExpression(identifier('grantOn'), tableArgs),
        callExpression(identifier('to'), roleArgs),
    ]);
};

const convertIdentifiers = (list) => list.items.map(extractId);

export const convertGrantRole = ({grantedRoles, granteeRoles}) => callExpression(identifier('grantRole'), [
    ...convertIdentifiers(grantedRoles),
    callExpression(identifier('to'), convertIdentifiers(granteeRoles)),
]);

export const convertRevokeRole = ({grantedRoles, granteeRoles}) => callExpression(identifier('revokeRole'), [
    ...convertIdentifiers(grantedRoles),
    callExpression(identifier('fromRoles'), convertIdentifiers(granteeRoles)),
]);

export const convertRevokePrivilege = (stmt) => {
    const privArgs = [];
    
    for (const p of stmt.privileges.items) {
        privArgs.push(identifier(p.privilegeKw.name));
    }
    
    const tableArgs = convertIdentifiers(stmt.resource.tables);
    const roleArgs = convertIdentifiers(stmt.roles);
    
    return callExpression(identifier('revoke'), [
        callExpression(identifier('privilege'), privArgs),
        callExpression(identifier('grantOn'), tableArgs),
        callExpression(identifier('fromRoles'), roleArgs),
    ]);
};

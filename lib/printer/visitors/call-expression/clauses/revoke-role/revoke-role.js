export const revokeRole = (path, {write, traverse}) => {
    const args = path.get('arguments');
    const fromArg = args.at(-1);
    const roles = args.slice(0, -1);
    
    write('REVOKE ');
    
    for (const [i, role] of roles.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(role);
    }
    
    write(' FROM ');
    traverse(fromArg);
};

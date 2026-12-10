export const grantRole = (path, {write, traverse}) => {
    const args = path.get('arguments');
    const toArg = args.at(-1);
    const roles = args.slice(0, -1);
    
    write('GRANT ');
    
    for (const [i, role] of roles.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(role);
    }
    
    write(' TO ');
    traverse(toArg);
};

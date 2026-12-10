export const dropRole = (path, {write, traverse}) => {
    write('DROP ROLE ');
    
    for (const [i, name] of path.get('arguments').entries()) {
        if (i > 0)
            write(', ');
        
        traverse(name);
    }
};

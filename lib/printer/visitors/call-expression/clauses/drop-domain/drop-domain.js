export const dropDomain = (path, {write, traverse}) => {
    write('DROP DOMAIN ');
    
    for (const [i, name] of path.get('arguments').entries()) {
        if (i > 0)
            write(', ');
        
        traverse(name);
    }
};

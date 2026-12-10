export const dropFunction = (path, {write, traverse}) => {
    write('DROP FUNCTION ');
    
    for (const [i, sig] of path.get('arguments').entries()) {
        if (i > 0)
            write(', ');
        
        traverse(sig);
    }
};

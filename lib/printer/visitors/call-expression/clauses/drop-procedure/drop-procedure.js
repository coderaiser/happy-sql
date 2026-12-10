export const dropProcedure = (path, {write, traverse}) => {
    write('DROP PROCEDURE ');
    
    for (const [i, sig] of path.get('arguments').entries()) {
        if (i > 0)
            write(', ');
        
        traverse(sig);
    }
};

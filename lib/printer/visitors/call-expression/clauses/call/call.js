export const call = (path, {write, traverse}) => {
    const args = path.get('arguments');
    
    write('CALL ');
    traverse(args[0]);
};

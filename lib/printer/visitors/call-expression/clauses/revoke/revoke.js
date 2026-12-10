export const revoke = (path, {write, traverse}) => {
    const [privArg, onArg, fromArg] = path.get('arguments');
    
    write('REVOKE ');
    traverse(privArg);
    write(' ON ');
    traverse(onArg);
    write(' FROM ');
    traverse(fromArg);
};

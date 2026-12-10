const createAlter = (keyword) => (path, {write, traverse}) => {
    const [signature, ...actions] = path.get('arguments');
    
    write(`ALTER ${keyword} `);
    traverse(signature);
    
    for (const action of actions) {
        write(' ');
        traverse(action);
    }
};

export const alterFunction = createAlter('FUNCTION');
export const alterProcedure = createAlter('PROCEDURE');

export const renameTo = (path, {write, traverse}) => {
    write('RENAME TO ');
    traverse(path.get('arguments')[0]);
};

export const ownerTo = (path, {write, traverse}) => {
    write('OWNER TO ');
    traverse(path.get('arguments')[0]);
};

export const setSchema = (path, {write, traverse}) => {
    write('SET SCHEMA ');
    traverse(path.get('arguments')[0]);
};

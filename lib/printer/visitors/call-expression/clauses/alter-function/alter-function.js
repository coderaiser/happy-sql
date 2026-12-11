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

export const volatile = (path, {write}) => {
    write('VOLATILE');
};

export const stable = (path, {write}) => {
    write('STABLE');
};

export const immutable = (path, {write}) => {
    write('IMMUTABLE');
};

export const leakproof = (path, {write}) => {
    write('LEAKPROOF');
};

export const notLeakproof = (path, {write}) => {
    write('NOT LEAKPROOF');
};

export const calledOnNullInput = (path, {write}) => {
    write('CALLED ON NULL INPUT');
};

export const returnsNullOnNullInput = (path, {write}) => {
    write('RETURNS NULL ON NULL INPUT');
};

export const strict = (path, {write}) => {
    write('STRICT');
};

export const parallelSafe = (path, {write}) => {
    write('PARALLEL SAFE');
};

export const parallelUnsafe = (path, {write}) => {
    write('PARALLEL UNSAFE');
};

export const parallelRestricted = (path, {write}) => {
    write('PARALLEL RESTRICTED');
};

export const security = (path, {write}) => {
    const [arg] = path.get('arguments');
    
    write(`SECURITY ${arg.node.value}`);
};

export const cost = (path, {write, traverse}) => {
    write('COST ');
    traverse(path.get('arguments')[0]);
};

export const rows = (path, {write, traverse}) => {
    write('ROWS ');
    traverse(path.get('arguments')[0]);
};

export const support = (path, {write, traverse}) => {
    write('SUPPORT ');
    traverse(path.get('arguments')[0]);
};

export const setLogged = (path, {write}) => {
    write('SET LOGGED');
};

export const setUnlogged = (path, {write}) => {
    write('SET UNLOGGED');
};

export const setParam = (path, {write, traverse}) => {
    const [name, ...values] = path.get('arguments');
    write('SET ');
    traverse(name);
    write(' TO ');
    for (const [i, value] of values.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(value);
    }
};

export const resetParam = (path, {write, traverse}) => {
    const [name] = path.get('arguments');
    write('RESET ');
    traverse(name);
};

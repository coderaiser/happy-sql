const createInfix = (op) => (path, {write, traverse}) => {
    const args = path.get('arguments');
    
    traverse(args[0]);
    write(` ${op} `);
    traverse(args[1]);
};

export const regexMatch = createInfix('~');
export const notRegexMatch = createInfix('!~');
export const regexIMatch = createInfix('~*');
export const notRegexIMatch = createInfix('!~*');
export const matches = createInfix('@@');
export const overlaps = createInfix('&&');

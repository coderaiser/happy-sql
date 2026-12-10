export const setRole = (path, {write, traverse}) => {
    write('SET ROLE ');
    traverse(path.get('arguments')[0]);
};

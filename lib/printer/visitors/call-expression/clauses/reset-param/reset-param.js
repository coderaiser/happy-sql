export const resetParam = (path, {write, traverse}) => {
    write('RESET ');
    traverse(path.get('arguments')[0]);
};

export const deallocate = (path, {write, traverse}) => {
    write('DEALLOCATE ');
    traverse(path.get('arguments')[0]);
};

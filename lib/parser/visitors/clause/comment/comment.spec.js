import {tryCatch} from 'try-catch';
import {convertComment} from '#parser/clause/comment';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: comment: comment-table', (t) => {
    t.transform('comment-table');
    t.end();
});

test('happy-sql: parser: clause: comment: comment-column', (t) => {
    t.transform('comment-column');
    t.end();
});

test('happy-sql: parser: clause: comment-trigger', (t) => {
    t.transform('comment-trigger');
    t.end();
});

test('happy-sql: parser: clause: comment: target without keyword', (t) => {
    const [error] = tryCatch(convertComment, {
        target: {
            type: 'unknown_target',
        },
    });
    
    t.equal(error.message, 'unknown_target not supported yet');
    t.end();
});

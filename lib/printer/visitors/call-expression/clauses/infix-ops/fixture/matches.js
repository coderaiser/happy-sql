[select('*', from(t, where(matches(body, to_tsquery('cat')))))];

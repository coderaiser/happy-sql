[createTrigger(t, after(events('INSERT', 'UPDATE'), foo), forEachRow(), execute(fn))];

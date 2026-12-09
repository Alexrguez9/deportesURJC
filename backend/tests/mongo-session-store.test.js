const { randomUUID } = require('node:crypto');
const os = require('node:os');
const { promisify } = require('node:util');
const { MongoStore } = require('connect-mongo');

test('persists and removes a session in the MongoDB store', async () => {
    const store = MongoStore.create({
        mongoUrl: process.env.MONGO_ATLAS_URI_TESTS,
        collectionName: 'sessions_ci',
        // NODE-7832: keep the workaround scoped to Jest.
        mongoOptions: { runtimeAdapters: { os }, serverSelectionTimeoutMS: 5000 },
        ttl: 60 * 60
    });
    const set = promisify(store.set.bind(store));
    const get = promisify(store.get.bind(store));
    const destroy = promisify(store.destroy.bind(store));
    const sid = randomUUID();

    try {
        await set(sid, {
            cookie: { expires: new Date(Date.now() + 60 * 60 * 1000) },
            user: { id: 'test-user' }
        });
        expect(await get(sid)).toMatchObject({ user: { id: 'test-user' } });
        await destroy(sid);
        expect(await get(sid)).toBeNull();
    } finally {
        await store.close();
    }
});

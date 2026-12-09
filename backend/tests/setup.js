const mongoose = require('mongoose');
const os = require('node:os');

jest.setTimeout(20000); // 20 seconds timeout for tests

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_ATLAS_URI_TESTS, {
    serverSelectionTimeoutMS: 5000,
    // NODE-7832: Jest cannot dynamically import the driver's OS adapter.
    runtimeAdapters: { os }
  });
  await mongoose.connection.db.command({ ping: 1 });
});

afterAll(async () => {
  if (mongoose.connection.readyState === 1 && mongoose.connection.db) {
    try {
      await mongoose.connection.db.dropDatabase();
    } catch (err) {
      console.error('❌ No se pudo hacer dropDatabase:', err.message);
    }
  }
  await mongoose.connection.close();
});

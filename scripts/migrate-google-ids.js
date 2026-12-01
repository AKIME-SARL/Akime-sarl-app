#!/usr/bin/env node

require('dotenv').config();

const dbConnection = require('../api/utils/database');
const User = require('../api/models/User');

async function migrateGoogleIds() {
  try {
    await dbConnection.connect();

    // A sparse unique index indexes explicit null values, but not missing fields.
    // Password users do not have a Google identity, so remove legacy null values.
    const result = await User.updateMany(
      { googleId: { $type: 'null' } },
      { $unset: { googleId: 1 } }
    );

    console.log(`✅ Removed legacy null googleId values from ${result.modifiedCount} user(s).`);
  } catch (error) {
    console.error('❌ Could not migrate googleId values:', error.message);
    process.exitCode = 1;
  } finally {
    await dbConnection.disconnect();
  }
}

if (require.main === module) {
  migrateGoogleIds();
}

module.exports = migrateGoogleIds;

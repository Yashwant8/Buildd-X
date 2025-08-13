require('dotenv').config();
const bcrypt = require('bcrypt');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');

(async () => {
  try {
    const username = process.argv[2] || process.env.ADMIN_USERNAME;
    const password = process.argv[3] || process.env.ADMIN_PASSWORD;
    if (!username || !password) {
      console.error('Usage: node scripts/seedAdmin.js <username> <password>');
      console.error('Or set ADMIN_USERNAME and ADMIN_PASSWORD in .env');
      process.exit(1);
    }

    await connectDB();

    const hash = await bcrypt.hash(password, 10);

    await Admin.updateOne(
      { username },
      { $set: { username, password_hash: hash } },
      { upsert: true }
    );

    console.log(`Admin '${username}' set/updated successfully.`);
    process.exit(0);
  } catch (err) {
    console.error('Failed seeding admin:', err.message || err);
    process.exit(1);
  }
})();

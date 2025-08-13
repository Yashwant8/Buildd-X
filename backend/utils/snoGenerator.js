const Counter = require('../models/Counter');

async function nextSno() {
  const updated = await Counter.findOneAndUpdate(
    { key: 'member_sno' },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return updated.seq;
}

module.exports = { nextSno };

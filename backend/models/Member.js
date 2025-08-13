const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
  sno: { type: Number, required: true, unique: true, index: true },
  name: { type: String, required: true },
  joining_date: { type: Date, required: true },
  duration: { type: String, required: true, enum: ['1 day', '1 month', '3 months', '6 months', '1 year'] },
  contact_no: { type: String, required: true },
  batch: { type: String, required: true, enum: ['Morning', 'Evening'] },
  payment_mode: { type: String, required: true, enum: ['Cash', 'Online'] }
}, { timestamps: true });

module.exports = mongoose.model('Member', MemberSchema);

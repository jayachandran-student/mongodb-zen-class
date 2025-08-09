const mongoose = require('mongoose');

const companyDriveSchema = new mongoose.Schema({
  company: String,
  date: Date,
  attended_students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

module.exports = mongoose.model('CompanyDrive', companyDriveSchema);

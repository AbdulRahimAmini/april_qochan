const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema({
  name: String,
  type: String,
  price: Number,
  purchaseDate: Date,
  status: String
},{timestamps:true});

module.exports = mongoose.model('Asset', AssetSchema);

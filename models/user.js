const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/userdb')
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));

const userSchema = new mongoose.Schema({
    image: String,
    email: String,
    name: String,
});

module.exports = mongoose.model('user', userSchema);

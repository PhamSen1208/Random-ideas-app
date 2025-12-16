const mongoose = require('mongoose');
const IdeaSchema = new mongoose.Schema({
    text: 
    {
        type: String, 
        required: [true, 'Hãy điền đủ thông tin !'] 
    },
    tag: 
    {
        type: String, 
    },
    userName: 
    {
        type: String, 
    },
    date: 
    {
        type: Date, 
        default: Date.now 
    },
});

module.exports = mongoose.model('Idea', IdeaSchema); 
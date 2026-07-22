const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    image:String,
    caption: String
})

/* user data*/

const postModel = mongoose.model("Post", noteSchema);

module.exports = postModel;
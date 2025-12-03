const { Schema, model, default: mongoose } = require('mongoose');
 
// This is the model you will be modifying
const PostSchema = new Schema({

  title: {
    type: String,
    required: true
  },
  body: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required:true
  }
}, {timestamps: true});
 

 
module.exports = mongoose.model('Post', PostSchema)
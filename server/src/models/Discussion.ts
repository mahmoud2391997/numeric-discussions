
import mongoose from 'mongoose';

const discussionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  number: { type: Number, required: true },
});

const Discussion = mongoose.model('Discussion', discussionSchema);
export default Discussion;

import mongoose from 'mongoose'

const PostSchema = new mongoose.Schema({
  img: { type: String, maxlength: 2048, match: /^https?:\/\// },
  title: { type: String, required: true, maxlength: 200 },
  shortDesc: { type: String, maxlength: 500 },
  body: { type: String, required: true, maxlength: 50000 },
})

export default mongoose.model('Post', PostSchema)

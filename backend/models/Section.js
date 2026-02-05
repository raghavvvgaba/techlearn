import mongoose from 'mongoose';

const sectionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    history: {
      type: String,
      default: ''
    },
    features: [{
      type: String
    }],
    setup: {
      instructions: {
        type: String,
        default: ''
      },
      codeExamples: [{
        type: String
      }],
      links: [{
        type: String
      }]
    }
  },
  order: {
    type: Number,
    required: true
  }
});

export default mongoose.model('Section', sectionSchema);

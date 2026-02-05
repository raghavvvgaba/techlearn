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
}, { _id: true });

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    default: ''
  },
  // Embedded sections: faster single-query reads for our demo (always load full course),
  // at the cost of larger Course documents and less reuse across courses.
  sections: [sectionSchema],
  metadata: {
    duration: {
      type: String,
      default: ''
    },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner'
    },
    category: {
      type: String,
      default: ''
    },
    tags: [{
      type: String
    }]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Course', courseSchema);

import mongoose from 'mongoose';

const projectSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    budget: { type: Number, required: true },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'On Hold', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
    team: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TeamMember' }],
    description: { type: String },
    progress: { type: Number, default: 0, min: 0, max: 100 },
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);
export default Project;
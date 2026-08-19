import mongoose from 'mongoose';

const inquirySchema = mongoose.Schema(
  {
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    budget: { type: Number },
    message: { type: String },
    status: {
      type: String,
      enum: ['Pending', 'Reviewed', 'Converted', 'Closed'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

const Inquiry = mongoose.model('Inquiry', inquirySchema);
export default Inquiry;
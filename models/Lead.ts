import mongoose, { Schema, models } from 'mongoose';

const leadSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    exam: { type: String, required: true },
    email: { type: String, required: false },
    status: { type: String, default: "New" }, // For your Admin Panel later!
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt dates
);

const Lead = models.Lead || mongoose.model('Lead', leadSchema);

export default Lead;
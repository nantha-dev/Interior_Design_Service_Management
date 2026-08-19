import Inquiry from '../models/Inquiry.js';

export const createInquiry = async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  res.status(201).json(inquiry);
};

export const getInquiries = async (req, res) => {
  const inquiries = await Inquiry.find({}).sort({ createdAt: -1 });
  res.json(inquiries);
};

export const updateInquiryStatus = async (req, res) => {
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (inquiry) res.json(inquiry);
  else {
    res.status(404);
    throw new Error('Inquiry not found');
  }
};

export const deleteInquiry = async (req, res) => {
  const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
  if (inquiry) res.json({ message: 'Inquiry removed' });
  else {
    res.status(404);
    throw new Error('Inquiry not found');
  }
};
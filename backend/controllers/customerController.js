import Customer from '../models/Customer.js';

export const getCustomers = async (req, res) => {
  const customers = await Customer.find({}).sort({ createdAt: -1 });
  res.json(customers);
};

export const createCustomer = async (req, res) => {
  const customer = await Customer.create(req.body);
  res.status(201).json(customer);
};

export const updateCustomer = async (req, res) => {
  const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (customer) res.json(customer);
  else {
    res.status(404);
    throw new Error('Customer not found');
  }
};

export const deleteCustomer = async (req, res) => {
  const customer = await Customer.findByIdAndDelete(req.params.id);
  if (customer) res.json({ message: 'Customer removed' });
  else {
    res.status(404);
    throw new Error('Customer not found');
  }
};
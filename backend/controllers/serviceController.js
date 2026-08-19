import Service from '../models/Service.js';

export const getServices = async (req, res) => {
  const services = await Service.find({});
  res.json(services);
};

export const getServiceById = async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (service) res.json(service);
  else {
    res.status(404);
    throw new Error('Service not found');
  }
};

export const createService = async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json(service);
};

export const updateService = async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (service) res.json(service);
  else {
    res.status(404);
    throw new Error('Service not found');
  }
};

export const deleteService = async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (service) res.json({ message: 'Service removed' });
  else {
    res.status(404);
    throw new Error('Service not found');
  }
};
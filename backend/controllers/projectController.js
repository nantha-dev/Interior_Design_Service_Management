import Project from '../models/Project.js';

export const getProjects = async (req, res) => {
  const projects = await Project.find({})
    .populate('customer', 'name email')
    .populate('service', 'title')
    .populate('team', 'name role');
  res.json(projects);
};

export const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('customer', 'name email phone')
    .populate('service', 'title description price')
    .populate('team', 'name role email');
  if (project) res.json(project);
  else {
    res.status(404);
    throw new Error('Project not found');
  }
};

export const createProject = async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json(project);
};

export const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  })
    .populate('customer', 'name email')
    .populate('service', 'title')
    .populate('team', 'name role');
  if (project) res.json(project);
  else {
    res.status(404);
    throw new Error('Project not found');
  }
};

export const updateProjectStatus = async (req, res) => {
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, progress: req.body.progress ?? undefined },
    { new: true }
  );
  if (project) res.json(project);
  else {
    res.status(404);
    throw new Error('Project not found');
  }
};

export const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (project) res.json({ message: 'Project removed' });
  else {
    res.status(404);
    throw new Error('Project not found');
  }
};
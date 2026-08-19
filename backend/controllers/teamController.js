import TeamMember from '../models/TeamMember.js';

export const getTeamMembers = async (req, res) => {
  const team = await TeamMember.find({});
  res.json(team);
};

export const createTeamMember = async (req, res) => {
  const member = await TeamMember.create(req.body);
  res.status(201).json(member);
};

export const updateTeamMember = async (req, res) => {
  const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (member) res.json(member);
  else {
    res.status(404);
    throw new Error('Team member not found');
  }
};

export const deleteTeamMember = async (req, res) => {
  const member = await TeamMember.findByIdAndDelete(req.params.id);
  if (member) res.json({ message: 'Team member removed' });
  else {
    res.status(404);
    throw new Error('Team member not found');
  }
};
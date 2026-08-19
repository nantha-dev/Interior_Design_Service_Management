import Customer from '../models/Customer.js';
import Project from '../models/Project.js';
import Inquiry from '../models/Inquiry.js';
import TeamMember from '../models/TeamMember.js';

export const getDashboardStats = async (req, res) => {
  const totalCustomers = await Customer.countDocuments();
  const totalProjects = await Project.countDocuments();
  const pendingInquiries = await Inquiry.countDocuments({ status: 'Pending' });
  const completedProjects = await Project.countDocuments({ status: 'Completed' });
  const totalTeamMembers = await TeamMember.countDocuments();
  const recentInquiries = await Inquiry.find({})
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    totalCustomers,
    totalProjects,
    pendingInquiries,
    completedProjects,
    totalTeamMembers,
    recentInquiries,
  });
};
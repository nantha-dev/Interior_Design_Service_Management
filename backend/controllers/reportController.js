import Project from '../models/Project.js';
import Customer from '../models/Customer.js';
import TeamMember from '../models/TeamMember.js';

export const getProjectStatusReport = async (req, res) => {
  const statuses = ['Pending', 'In Progress', 'On Hold', 'Completed', 'Cancelled'];
  const counts = await Project.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const result = statuses.map((status) => ({
    status,
    count: counts.find((c) => c._id === status)?.count || 0,
  }));
  res.json(result);
};

export const getCustomerReport = async (req, res) => {
  const report = await Customer.aggregate([
    {
      $lookup: {
        from: 'projects',
        localField: '_id',
        foreignField: 'customer',
        as: 'projects',
      },
    },
    {
      $project: {
        name: 1,
        email: 1,
        totalProjects: { $size: '$projects' },
        totalBudget: { $sum: '$projects.budget' },
      },
    },
    { $sort: { totalProjects: -1 } },
  ]);
  res.json(report);
};

export const getTeamPerformanceReport = async (req, res) => {
  const report = await TeamMember.aggregate([
    {
      $lookup: {
        from: 'projects',
        localField: '_id',
        foreignField: 'team',
        as: 'projects',
      },
    },
    {
      $project: {
        name: 1,
        role: 1,
        totalProjects: { $size: '$projects' },
        completedProjects: {
          $size: {
            $filter: {
              input: '$projects',
              as: 'project',
              cond: { $eq: ['$$project.status', 'Completed'] },
            },
          },
        },
      },
    },
  ]);
  res.json(report);
};

export const getProjectStats = async (req, res) => {
  const total = await Project.countDocuments();
  const avgBudget = await Project.aggregate([
    { $group: { _id: null, avg: { $avg: '$budget' } } },
  ]);
  const totalBudget = await Project.aggregate([
    { $group: { _id: null, total: { $sum: '$budget' } } },
  ]);
  res.json({
    totalProjects: total,
    averageBudget: avgBudget[0]?.avg || 0,
    totalBudget: totalBudget[0]?.total || 0,
  });
};
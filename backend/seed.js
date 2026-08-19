import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Load env variables
dotenv.config();

// Import models
import User from './models/User.js';
import Service from './models/Service.js';
import Inquiry from './models/Inquiry.js';
import Customer from './models/Customer.js';
import Project from './models/Project.js';
import TeamMember from './models/TeamMember.js';

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// User data (10)
const users = [
  { name: 'Admin One', email: 'admin1@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Two', email: 'admin2@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Three', email: 'admin3@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Four', email: 'admin4@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Five', email: 'admin5@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Six', email: 'admin6@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Seven', email: 'admin7@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Eight', email: 'admin8@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Nine', email: 'admin9@example.com', password: 'password123', role: 'admin' },
  { name: 'Admin Ten', email: 'admin10@example.com', password: 'password123', role: 'admin' },
];

// Service data (10)
const services = [
  { title: 'Full Home Interior', description: 'Complete interior design for entire home.', category: 'Full Home', price: 5000, duration: '4-6 weeks', image: '', features: ['Space planning', 'Furniture selection', 'Lighting design'] },
  { title: 'Living Room Design', description: 'Custom living room design.', category: 'Living Room', price: 1500, duration: '2-3 weeks', image: '', features: ['Furniture layout', 'Color scheme', 'Wall art'] },
  { title: 'Bedroom Design', description: 'Cozy bedroom design.', category: 'Bedroom', price: 1200, duration: '2-3 weeks', image: '', features: ['Wardrobe design', 'Lighting plan', 'Textile selection'] },
  { title: 'Kitchen Remodeling', description: 'Modern kitchen design.', category: 'Kitchen', price: 3500, duration: '3-4 weeks', image: '', features: ['Cabinet design', 'Countertop selection', 'Appliance integration'] },
  { title: 'Bathroom Renovation', description: 'Luxury bathroom design.', category: 'Bathroom', price: 2500, duration: '2-4 weeks', image: '', features: ['Tile selection', 'Fixture upgrade', 'Waterproofing'] },
  { title: 'Office Interior', description: 'Professional office interior design.', category: 'Office', price: 4000, duration: '3-5 weeks', image: '', features: ['Workstation layout', 'Ergonomic furniture', 'Lighting'] },
  { title: 'Retail Store Design', description: 'Attractive retail store design.', category: 'Commercial', price: 6000, duration: '4-6 weeks', image: '', features: ['Store layout', 'Display units', 'Signage'] },
  { title: 'Restaurant Interior', description: 'Ambient restaurant interior design.', category: 'Commercial', price: 8000, duration: '5-8 weeks', image: '', features: ['Seating plan', 'Mood lighting', 'Bar design'] },
  { title: 'Outdoor Living Space', description: 'Beautiful outdoor space design.', category: 'Outdoor', price: 3000, duration: '3-5 weeks', image: '', features: ['Patio design', 'Landscaping', 'Outdoor furniture'] },
  { title: 'Custom Furniture Design', description: 'Bespoke furniture design.', category: 'Custom', price: 2000, duration: '2-4 weeks', image: '', features: ['Custom built-ins', 'Material selection', 'Finish options'] },
];

// Inquiry data (10)
const inquiries = [
  { customerName: 'Alice Johnson', email: 'alice@example.com', phone: '555-0001', service: 'Full Home Interior', budget: 6000, message: 'Need design for new house.' },
  { customerName: 'Bob Smith', email: 'bob@example.com', phone: '555-0002', service: 'Living Room Design', budget: 1800, message: 'Want a modern living room.' },
  { customerName: 'Charlie Brown', email: 'charlie@example.com', phone: '555-0003', service: 'Kitchen Remodeling', budget: 4000, message: 'Kitchen needs update.' },
  { customerName: 'Diana Prince', email: 'diana@example.com', phone: '555-0004', service: 'Bathroom Renovation', budget: 2800, message: 'Bathroom is outdated.' },
  { customerName: 'Evan Wright', email: 'evan@example.com', phone: '555-0005', service: 'Office Interior', budget: 4500, message: 'Office space needs redesign.' },
  { customerName: 'Fiona Davis', email: 'fiona@example.com', phone: '555-0006', service: 'Retail Store Design', budget: 7000, message: 'Opening a new boutique.' },
  { customerName: 'George Miller', email: 'george@example.com', phone: '555-0007', service: 'Restaurant Interior', budget: 9000, message: 'Restaurant renovation.' },
  { customerName: 'Helen Clark', email: 'helen@example.com', phone: '555-0008', service: 'Outdoor Living Space', budget: 3500, message: 'Backyard makeover.' },
  { customerName: 'Ivan Lee', email: 'ivan@example.com', phone: '555-0009', service: 'Bedroom Design', budget: 1400, message: 'Master bedroom design.' },
  { customerName: 'Jack Taylor', email: 'jack@example.com', phone: '555-0010', service: 'Custom Furniture Design', budget: 2500, message: 'Need custom bookshelf.' },
];

// Customer data (10)
const customers = [
  { name: 'Alice Johnson', email: 'alice@example.com', phone: '555-0001', address: '123 Main St, Springfield' },
  { name: 'Bob Smith', email: 'bob@example.com', phone: '555-0002', address: '456 Oak Ave, Springfield' },
  { name: 'Charlie Brown', email: 'charlie@example.com', phone: '555-0003', address: '789 Pine Rd, Springfield' },
  { name: 'Diana Prince', email: 'diana@example.com', phone: '555-0004', address: '321 Elm St, Springfield' },
  { name: 'Evan Wright', email: 'evan@example.com', phone: '555-0005', address: '654 Maple Dr, Springfield' },
  { name: 'Fiona Davis', email: 'fiona@example.com', phone: '555-0006', address: '987 Cedar Ln, Springfield' },
  { name: 'George Miller', email: 'george@example.com', phone: '555-0007', address: '147 Birch Blvd, Springfield' },
  { name: 'Helen Clark', email: 'helen@example.com', phone: '555-0008', address: '258 Walnut St, Springfield' },
  { name: 'Ivan Lee', email: 'ivan@example.com', phone: '555-0009', address: '369 Spruce Ct, Springfield' },
  { name: 'Jack Taylor', email: 'jack@example.com', phone: '555-0010', address: '741 Ash St, Springfield' },
];

// Team Member data (10)
const teamMembers = [
  { name: 'Sarah Connor', email: 'sarah@studio.com', phone: '555-1001', role: 'Senior Designer', avatar: '', bio: '10 years experience in residential design.' },
  { name: 'John Wick', email: 'john@studio.com', phone: '555-1002', role: 'Project Manager', avatar: '', bio: 'Expert in project coordination.' },
  { name: 'Emma Stone', email: 'emma@studio.com', phone: '555-1003', role: 'Interior Designer', avatar: '', bio: 'Specializes in modern styles.' },
  { name: 'Michael Scott', email: 'michael@studio.com', phone: '555-1004', role: '3D Visualizer', avatar: '', bio: 'Creates realistic 3D renders.' },
  { name: 'Lisa Simpson', email: 'lisa@studio.com', phone: '555-1005', role: 'Furniture Designer', avatar: '', bio: 'Custom furniture design.' },
  { name: 'David Beckham', email: 'david@studio.com', phone: '555-1006', role: 'Lighting Consultant', avatar: '', bio: 'Lighting design specialist.' },
  { name: 'Megan Fox', email: 'megan@studio.com', phone: '555-1007', role: 'Decorator', avatar: '', bio: 'Home staging and decor.' },
  { name: 'Robert Downey', email: 'robert@studio.com', phone: '555-1008', role: 'Architect', avatar: '', bio: 'Architectural planning.' },
  { name: 'Scarlett Johansson', email: 'scarlett@studio.com', phone: '555-1009', role: 'Interior Designer', avatar: '', bio: 'Focus on sustainable design.' },
  { name: 'Chris Evans', email: 'chris@studio.com', phone: '555-1010', role: 'Landscape Designer', avatar: '', bio: 'Outdoor space specialist.' },
];

// Project data (10) – will use IDs from customers, services, team after creation
const projects = [
  { title: 'Johnson Residence', customerIndex: 0, serviceIndex: 0, budget: 6000, status: 'In Progress', progress: 40 },
  { title: 'Smith Living Room', customerIndex: 1, serviceIndex: 1, budget: 1800, status: 'Completed', progress: 100 },
  { title: 'Brown Kitchen', customerIndex: 2, serviceIndex: 3, budget: 4000, status: 'On Hold', progress: 20 },
  { title: 'Prince Bathroom', customerIndex: 3, serviceIndex: 4, budget: 2800, status: 'Pending', progress: 0 },
  { title: 'Wright Office', customerIndex: 4, serviceIndex: 5, budget: 4500, status: 'In Progress', progress: 60 },
  { title: 'Davis Boutique', customerIndex: 5, serviceIndex: 6, budget: 7000, status: 'Completed', progress: 100 },
  { title: 'Miller Restaurant', customerIndex: 6, serviceIndex: 7, budget: 9000, status: 'In Progress', progress: 70 },
  { title: 'Clark Backyard', customerIndex: 7, serviceIndex: 8, budget: 3500, status: 'Pending', progress: 0 },
  { title: 'Lee Bedroom', customerIndex: 8, serviceIndex: 2, budget: 1400, status: 'Cancelled', progress: 0 },
  { title: 'Taylor Custom Furniture', customerIndex: 9, serviceIndex: 9, budget: 2500, status: 'Completed', progress: 100 },
];

const seedDatabase = async () => {
  try {
    // Connect
    await connectDB();

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Service.deleteMany({}),
      Inquiry.deleteMany({}),
      Customer.deleteMany({}),
      TeamMember.deleteMany({}),
      Project.deleteMany({}),
    ]);
    console.log('Existing data cleared');

    // Seed Users (hash passwords)
    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );
    await User.insertMany(hashedUsers);
    console.log('Users seeded: 10');

    // Seed Services
    await Service.insertMany(services);
    console.log('Services seeded: 10');

    // Seed Inquiries
    await Inquiry.insertMany(inquiries);
    console.log('Inquiries seeded: 10');

    // Seed Customers
    const createdCustomers = await Customer.insertMany(customers);
    console.log('Customers seeded: 10');

    // Seed Team Members
    const createdTeamMembers = await TeamMember.insertMany(teamMembers);
    console.log('Team Members seeded: 10');

    // Seed Projects – need to reference created customers/services/team
    const createdServices = await Service.find({}).lean();
    const projectsWithRefs = projects.map((project, index) => ({
      title: project.title,
      customer: createdCustomers[index]._id,
      service: createdServices[project.serviceIndex]._id,
      budget: project.budget,
      startDate: new Date(),
      endDate: null,
      status: project.status,
      team: [
        createdTeamMembers[index % createdTeamMembers.length]._id,
        createdTeamMembers[(index + 1) % createdTeamMembers.length]._id,
      ],
      description: `Project for ${createdCustomers[index].name}`,
      progress: project.progress,
    }));
    await Project.insertMany(projectsWithRefs);
    console.log('Projects seeded: 10');

    console.log('\n✅ All data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
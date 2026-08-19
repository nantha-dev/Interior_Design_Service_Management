import { useState } from 'react';
import useFetch from '../../hooks/useFetch.js';
import API from '../../api/axios.js';
import Loader from '../../components/UI/Loader.jsx';
import Button from '../../components/UI/Button.jsx';
import Modal from '../../components/UI/Modal.jsx';
import Input from '../../components/UI/Input.jsx';
import Select from '../../components/UI/Select.jsx';
import StatusBadge from '../../components/UI/StatusBadge.jsx';

const AdminProjects = () => {
  const { data: projects, loading, refetch } = useFetch('/projects');
  const { data: customers } = useFetch('/customers');
  const { data: services } = useFetch('/services');
  const { data: team } = useFetch('/team');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [form, setForm] = useState({
    title: '',
    customer: '',
    service: '',
    budget: '',
    startDate: '',
    endDate: '',
    status: 'Pending',
    team: [],
    description: '',
    progress: 0,
  });

  const openCreate = () => {
    setEditingProject(null);
    setForm({
      title: '',
      customer: '',
      service: '',
      budget: '',
      startDate: '',
      endDate: '',
      status: 'Pending',
      team: [],
      description: '',
      progress: 0,
    });
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingProject(project);
    setForm({
      title: project.title,
      customer: project.customer?._id || '',
      service: project.service?._id || '',
      budget: project.budget,
      startDate: project.startDate?.slice(0, 10),
      endDate: project.endDate?.slice(0, 10),
      status: project.status,
      team: project.team?.map((t) => t._id) || [],
      description: project.description,
      progress: project.progress,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProject) {
        await API.put(`/projects/${editingProject._id}`, form);
      } else {
        await API.post('/projects', form);
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (id, status) => {
    await API.put(`/projects/${id}/status`, { status });
    refetch();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this project?')) {
      await API.delete(`/projects/${id}`);
      refetch();
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button onClick={openCreate}>+ New Project</Button>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Customer</th>
              <th className="px-4 py-2 text-left">Service</th>
              <th className="px-4 py-2 text-left">Budget</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Progress</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects?.map((project) => (
              <tr key={project._id}>
                <td className="px-4 py-2">{project.title}</td>
                <td className="px-4 py-2">{project.customer?.name}</td>
                <td className="px-4 py-2">{project.service?.title}</td>
                <td className="px-4 py-2">${project.budget}</td>
                <td className="px-4 py-2"><StatusBadge status={project.status} /></td>
                <td className="px-4 py-2">{project.progress}%</td>
                <td className="px-4 py-2 flex gap-2">
                  <Button variant="secondary" onClick={() => openEdit(project)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDelete(project._id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingProject ? 'Edit Project' : 'New Project'}>
        <form onSubmit={handleSubmit}>
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Select
            label="Customer"
            value={form.customer}
            onChange={(e) => setForm({ ...form, customer: e.target.value })}
            options={customers?.map((c) => ({ value: c._id, label: c.name })) || []}
            required
          />
          <Select
            label="Service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            options={services?.map((s) => ({ value: s._id, label: s.title })) || []}
            required
          />
          <Input label="Budget" type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} required />
          <Input label="Start Date" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          <Input label="End Date" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
          <Select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            options={['Pending', 'In Progress', 'On Hold', 'Completed', 'Cancelled'].map((s) => ({ value: s, label: s }))}
          />
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Team Members</label>
            <select
              multiple
              value={form.team}
              onChange={(e) => setForm({ ...form, team: Array.from(e.target.selectedOptions, (o) => o.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              {team?.map((t) => (
                <option key={t._id} value={t._id}>{t.name} - {t.role}</option>
              ))}
            </select>
          </div>
          <Input label="Progress (%)" type="number" min="0" max="100" value={form.progress} onChange={(e) => setForm({ ...form, progress: e.target.value })} />
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              rows="3"
            ></textarea>
          </div>
          <Button type="submit">{editingProject ? 'Update' : 'Create'}</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminProjects;
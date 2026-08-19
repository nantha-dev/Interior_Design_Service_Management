import { useState } from 'react';
import useFetch from '../../hooks/useFetch.js';
import API from '../../api/axios.js';
import Loader from '../../components/UI/Loader.jsx';
import Button from '../../components/UI/Button.jsx';
import Modal from '../../components/UI/Modal.jsx';
import Input from '../../components/UI/Input.jsx';

const AdminTeam = () => {
  const { data: team, loading, refetch } = useFetch('/team');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', bio: '', avatar: '' });

  const openCreate = () => {
    setEditingMember(null);
    setForm({ name: '', email: '', phone: '', role: '', bio: '', avatar: '' });
    setModalOpen(true);
  };

  const openEdit = (member) => {
    setEditingMember(member);
    setForm({ ...member });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingMember) {
        await API.put(`/team/${editingMember._id}`, form);
      } else {
        await API.post('/team', form);
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this team member?')) {
      await API.delete(`/team/${id}`);
      refetch();
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Team Members</h1>
        <Button onClick={openCreate}>+ Add Member</Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {team?.map((member) => (
          <div key={member._id} className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-500">{member.role}</p>
            <p className="text-sm">{member.email}</p>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" onClick={() => openEdit(member)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(member._id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingMember ? 'Edit Team Member' : 'Add Team Member'}>
        <form onSubmit={handleSubmit}>
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
          <Input label="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          <Input label="Avatar URL" value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value })} />
          <Button type="submit">{editingMember ? 'Update' : 'Create'}</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminTeam;
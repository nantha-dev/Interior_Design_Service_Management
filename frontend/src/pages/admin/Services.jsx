import { useState } from 'react';
import useFetch from '../../hooks/useFetch.js';
import API from '../../api/axios.js';
import Loader from '../../components/UI/Loader.jsx';
import Button from '../../components/UI/Button.jsx';
import Modal from '../../components/UI/Modal.jsx';
import Input from '../../components/UI/Input.jsx';

const AdminServices = () => {
  const { data: services, loading, refetch } = useFetch('/services');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    duration: '',
    image: '',
  });

  const openCreate = () => {
    setEditingService(null);
    setForm({ title: '', description: '', category: '', price: '', duration: '', image: '' });
    setModalOpen(true);
  };

  const openEdit = (service) => {
    setEditingService(service);
    setForm({
      title: service.title,
      description: service.description,
      category: service.category,
      price: service.price,
      duration: service.duration,
      image: service.image,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingService) {
        await API.put(`/services/${editingService._id}`, form);
      } else {
        await API.post('/services', form);
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this service?')) {
      await API.delete(`/services/${id}`);
      refetch();
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Services</h1>
        <Button onClick={openCreate}>+ Add Service</Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {services?.map((service) => (
          <div key={service._id} className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold">{service.title}</h3>
            <p className="text-sm text-gray-500">{service.category}</p>
            <p className="font-bold mt-2">${service.price}</p>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" onClick={() => openEdit(service)}>Edit</Button>
              <Button variant="danger" onClick={() => handleDelete(service._id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingService ? 'Edit Service' : 'Add Service'}>
        <form onSubmit={handleSubmit}>
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <Input label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
          <Input label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <Input label="Duration" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          <Input label="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <Button type="submit">{editingService ? 'Update' : 'Create'}</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AdminServices;
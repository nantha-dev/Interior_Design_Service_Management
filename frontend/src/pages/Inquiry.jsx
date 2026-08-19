import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import API from '../api/axios.js';
import Input from '../components/UI/Input.jsx';
import Button from '../components/UI/Button.jsx';

const Inquiry = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    service: searchParams.get('service') || '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/inquiries', form);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed');
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-sm text-center">
          <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
          <p className="text-gray-600 mb-4">Your inquiry has been submitted. We'll contact you soon.</p>
          <Link to="/" className="text-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-dark">Interior Studio</Link>
      </nav>
      <div className="max-w-lg mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold mb-6">Project Inquiry</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm">
          <Input label="Name" name="customerName" value={form.customerName} onChange={handleChange} required />
          <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
          <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
          <Input label="Service" name="service" value={form.service} onChange={handleChange} required />
          <Input label="Budget ($)" type="number" name="budget" value={form.budget} onChange={handleChange} />
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              rows="4"
            ></textarea>
          </div>
          <Button type="submit">Submit Inquiry</Button>
        </form>
      </div>
    </div>
  );
};

export default Inquiry;
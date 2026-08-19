import useFetch from '../../hooks/useFetch.js';
import API from '../../api/axios.js';
import Loader from '../../components/UI/Loader.jsx';
import StatusBadge from '../../components/UI/StatusBadge.jsx';
import Select from '../../components/UI/Select.jsx';

const AdminInquiries = () => {
  const { data: inquiries, loading, refetch } = useFetch('/inquiries');

  const handleStatusChange = async (id, status) => {
    await API.put(`/inquiries/${id}`, { status });
    refetch();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this inquiry?')) {
      await API.delete(`/inquiries/${id}`);
      refetch();
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Inquiries</h1>
      <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Service</th>
              <th className="px-4 py-2 text-left">Budget</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {inquiries?.map((inq) => (
              <tr key={inq._id}>
                <td className="px-4 py-2">{inq.customerName}</td>
                <td className="px-4 py-2">{inq.email}</td>
                <td className="px-4 py-2">{inq.service}</td>
                <td className="px-4 py-2">${inq.budget}</td>
                <td className="px-4 py-2"><StatusBadge status={inq.status} /></td>
                <td className="px-4 py-2 flex gap-2">
                  <Select
                    value={inq.status}
                    onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                    options={['Pending', 'Reviewed', 'Converted', 'Closed'].map((s) => ({ value: s, label: s }))}
                  />
                  <button onClick={() => handleDelete(inq._id)} className="text-red-600">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminInquiries;
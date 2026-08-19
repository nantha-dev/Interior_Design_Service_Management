import useFetch from '../../hooks/useFetch.js';
import Loader from '../../components/UI/Loader.jsx';
import StatCard from '../../components/Dashboard/StatCard.jsx';
import StatusBadge from '../../components/UI/StatusBadge.jsx';

const Dashboard = () => {
  const { data, loading, error } = useFetch('/dashboard');

  if (loading) return <Loader />;
  if (error) return <p className="text-red-500">{error}</p>;

  const stats = [
    { label: 'Total Customers', value: data?.totalCustomers, icon: '👥' },
    { label: 'Total Projects', value: data?.totalProjects, icon: '📐' },
    { label: 'Pending Inquiries', value: data?.pendingInquiries, icon: '📩' },
    { label: 'Completed Projects', value: data?.completedProjects, icon: '✅' },
    { label: 'Team Members', value: data?.totalTeamMembers, icon: '👷' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Inquiries</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Name</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Service</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {data?.recentInquiries?.map((inq) => (
                <tr key={inq._id}>
                  <td className="px-4 py-2">{inq.customerName}</td>
                  <td className="px-4 py-2">{inq.service}</td>
                  <td className="px-4 py-2"><StatusBadge status={inq.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
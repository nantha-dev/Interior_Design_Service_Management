import { useState } from 'react';
import useFetch from '../../hooks/useFetch.js';
import API from '../../api/axios.js';
import Loader from '../../components/UI/Loader.jsx';
import Button from '../../components/UI/Button.jsx';

const AdminReports = () => {
  const [reportType, setReportType] = useState('project-status');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchReport = async (type) => {
    setLoading(true);
    try {
      const { data } = await API.get(`/reports/${type}`);
      setReportData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReportType = (type) => {
    setReportType(type);
    fetchReport(type);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Reports</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        <Button variant={reportType === 'project-status' ? 'primary' : 'secondary'} onClick={() => handleReportType('project-status')}>
          Project Status
        </Button>
        <Button variant={reportType === 'customers' ? 'primary' : 'secondary'} onClick={() => handleReportType('customers')}>
          Customer Report
        </Button>
        <Button variant={reportType === 'team-performance' ? 'primary' : 'secondary'} onClick={() => handleReportType('team-performance')}>
          Team Performance
        </Button>
        <Button variant={reportType === 'project-stats' ? 'primary' : 'secondary'} onClick={() => handleReportType('project-stats')}>
          Project Statistics
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : reportData ? (
        <div className="bg-white rounded-lg shadow-sm p-6 overflow-x-auto">
          {reportType === 'project-stats' ? (
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded"><p className="text-sm text-gray-500">Total Projects</p><p className="text-2xl font-bold">{reportData.totalProjects}</p></div>
              <div className="p-4 bg-gray-50 rounded"><p className="text-sm text-gray-500">Average Budget</p><p className="text-2xl font-bold">${reportData.averageBudget.toFixed(2)}</p></div>
              <div className="p-4 bg-gray-50 rounded"><p className="text-sm text-gray-500">Total Budget</p><p className="text-2xl font-bold">${reportData.totalBudget.toLocaleString()}</p></div>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  {Object.keys(reportData[0] || {}).map((key) => (
                    <th key={key} className="px-4 py-2 text-left text-xs font-medium text-gray-500">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reportData.map((item, idx) => (
                  <tr key={idx}>
                    {Object.values(item).map((val, i) => (
                      <td key={i} className="px-4 py-2">{typeof val === 'object' ? JSON.stringify(val) : val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <p className="text-gray-500">Select a report type to view data.</p>
      )}
    </div>
  );
};

export default AdminReports;
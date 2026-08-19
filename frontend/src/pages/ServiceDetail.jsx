import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import Loader from '../components/UI/Loader.jsx';
import ErrorMessage from '../components/UI/ErrorMessage.jsx';

const ServiceDetail = () => {
  const { id } = useParams();
  const { data: service, loading, error } = useFetch(`/services/${id}`);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4">
        <Link to="/services" className="text-primary">← Back to Services</Link>
      </nav>
      <div className="max-w-4xl mx-auto py-12 px-4">
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h1 className="text-3xl font-bold mb-4">{service?.title}</h1>
            <p className="text-gray-600 mb-4">{service?.description}</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div><strong>Category:</strong> {service?.category}</div>
              <div><strong>Price:</strong> ${service?.price}</div>
              <div><strong>Duration:</strong> {service?.duration}</div>
            </div>
            <Link to={`/inquiry?service=${service?.title}`} className="bg-primary text-white px-6 py-2 rounded-md">
              Request This Service
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceDetail;
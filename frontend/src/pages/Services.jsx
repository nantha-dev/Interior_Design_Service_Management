import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import Loader from '../components/UI/Loader.jsx';
import ErrorMessage from '../components/UI/ErrorMessage.jsx';

const Services = () => {
  const { data: services, loading, error } = useFetch('/services');

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-dark">Interior Studio</Link>
        <Link to="/inquiry" className="bg-primary text-white px-4 py-2 rounded-md">Get a Quote</Link>
      </nav>

      <div className="max-w-6xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold mb-8">Our Services</h1>
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {services?.map((service) => (
              <Link
                key={service._id}
                to={`/services/${service._id}`}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <img src={service.image || 'https://via.placeholder.com/300'} alt={service.title} className="w-full h-48 object-cover rounded-t-lg" />
                <div className="p-4">
                  <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
                  <p className="text-gray-600 line-clamp-2">{service.description}</p>
                  <p className="mt-3 font-bold text-primary">${service.price}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
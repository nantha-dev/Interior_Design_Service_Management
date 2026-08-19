import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-dark">Interior Studio</h1>
        <div className="space-x-4">
          <Link to="/services" className="text-gray-700 hover:text-primary">Services</Link>
          <Link to="/inquiry" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary">
            Get a Quote
          </Link>
        </div>
      </nav>

      <header className="text-center py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <h2 className="text-4xl font-bold mb-4">Transform Your Space</h2>
        <p className="text-lg mb-8">Professional interior design services tailored to your style</p>
        <Link to="/services" className="bg-white text-primary px-6 py-3 rounded-md font-medium">
          View Services
        </Link>
      </header>

      <section className="max-w-6xl mx-auto py-12 px-4 grid md:grid-cols-3 gap-8">
        {['Custom Design', 'Space Planning', 'Project Management'].map((feature) => (
          <div key={feature} className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold mb-2">{feature}</h3>
            <p className="text-gray-600">We provide expert {feature.toLowerCase()} services to bring your vision to life.</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
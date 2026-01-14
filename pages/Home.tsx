
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const features = [
    { icon: '👨‍🏫', title: 'ICT Education', description: 'Designing and delivering modern ICT lessons aligned with national standards.' },
    { icon: '🖥', title: 'Technical Support', description: 'Expert system troubleshooting and infrastructure maintenance.' },
    { icon: '✍️', title: 'Tech Blogging', description: 'Writing insightful articles on digital literacy and computer safety.' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
            <div className="flex-1">
              <h1 className="text-4xl sm:text-6xl font-heading font-bold text-textPrimary tracking-tight mb-6">
                Hello, I’m <br />
                <span className="text-primary">Mohamed Asarudeen</span>
              </h1>
              <p className="text-xl sm:text-2xl text-textSecondary max-w-2xl mx-auto lg:mx-0 mb-10">
                ICT Teacher | ICT Technician | Technology Writer
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
                <Link 
                  to="/projects" 
                  className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 text-center"
                >
                  View Projects
                </Link>
                <Link 
                  to="/blog" 
                  className="w-full sm:w-auto px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300 text-center"
                >
                  Read Blog
                </Link>
              </div>
            </div>

            {/* Profile Image Column */}
            <div className="flex-shrink-0 relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border-8 border-white shadow-2xl overflow-hidden ring-4 ring-blue-50">
                <img 
                  src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop" 
                  alt="Mohamed Asarudeen Speaking" 
                  className="w-full h-full object-cover"
                  title="Your profile picture (Speaking at Podium)"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white text-2xl shadow-lg border-4 border-white">
                👋
              </div>
            </div>
          </div>
        </div>
        
        {/* Background blobs for aesthetics */}
        <div className="absolute top-0 -z-10 left-1/2 -translate-x-1/2 blur-3xl opacity-20 pointer-events-none">
          <div className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-blue-600 to-green-400"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, idx) => (
              <div 
                key={idx} 
                className="p-8 bg-background border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-heading font-bold mb-2">{f.title}</h3>
                <p className="text-textSecondary">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Projects Preview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold mb-12">Focus Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
                <div className="aspect-video bg-slate-200">
                  <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop" alt="ICT Education" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 text-left">
                  <h3 className="text-lg font-heading font-semibold mb-2">Digital Learning Programs</h3>
                  <p className="text-sm text-textSecondary line-clamp-2">Empowering the next generation with essential technological skills.</p>
                </div>
            </div>
            <div className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
                <div className="aspect-video bg-slate-200">
                  <img src="https://images.unsplash.com/photo-1558494949-ef010958a196?q=80&w=600&auto=format&fit=crop" alt="Technical Support" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 text-left">
                  <h3 className="text-lg font-heading font-semibold mb-2">Infrastructure Support</h3>
                  <p className="text-sm text-textSecondary line-clamp-2">Maintaining robust hardware and software systems in academic settings.</p>
                </div>
            </div>
            <div className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
                <div className="aspect-video bg-slate-200">
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" alt="Marketing" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 text-left">
                  <h3 className="text-lg font-heading font-semibold mb-2">Sales Strategy</h3>
                  <p className="text-sm text-textSecondary line-clamp-2">Leveraging market research for successful promotional campaigns.</p>
                </div>
            </div>
          </div>
          <div className="mt-12">
            <Link to="/projects" className="text-primary font-semibold hover:underline">Explore full experience &rarr;</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

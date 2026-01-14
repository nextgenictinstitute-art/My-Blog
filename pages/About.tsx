
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const About: React.FC = () => {
  const skills = [
    { name: 'System Troubleshooting', level: '95%' },
    { name: 'Teaching & Lesson Planning', level: '98%' },
    { name: 'Project Management', level: '85%' },
    { name: 'Network Maintenance', level: '90%' },
    { name: 'Digital Literacy Training', level: '96%' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
        {/* Story Section */}
        <div>
          <h1 className="text-4xl font-heading font-bold text-textPrimary mb-8">Professional Journey</h1>
          <div className="prose prose-lg text-textSecondary space-y-6">
            <p>
              I am <strong>Mohamed Asarudeen</strong>, an ICT Teacher and Technician based in Mukkarawewa, Sri Lanka. My work is driven by a commitment to bridging the gap between complex technology and accessible education.
            </p>
            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-100 shadow-xl border-4 border-white mb-8">
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop" 
                alt="Working in ICT Lab" 
                className="w-full h-full object-cover"
                title="Your professional office setting"
              />
            </div>
            
            <h3 className="text-xl font-heading font-bold text-textPrimary mt-8 mb-4">Educational Background</h3>
            <ul className="space-y-4">
              <li className="flex flex-col border-l-4 border-primary pl-4">
                <span className="font-bold text-textPrimary">National Diploma in Teaching – ICT (2019–2022)</span>
                <span className="text-sm">Pasdunrata National College of Education</span>
              </li>
              <li className="flex flex-col border-l-4 border-blue-200 pl-4">
                <span className="font-bold text-textPrimary">Higher National Diploma in IT (2018–2020)</span>
                <span className="text-sm">ATI Trincomalee</span>
              </li>
              <li className="flex flex-col border-l-4 border-blue-200 pl-4">
                <span className="font-bold text-textPrimary">NVQ Level 4 – ICT Technician (2016–2017)</span>
                <span className="text-sm">NAITA Vavuniya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Profile & Skills */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <h2 className="text-2xl font-heading font-bold mb-6 flex items-center">
              <span className="mr-3">⚙️</span> Core Expertise
            </h2>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-textPrimary">{skill.name}</span>
                    <span className="text-sm text-textSecondary">{skill.level}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: skill.level }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary rounded-3xl p-8 text-white shadow-2xl">
            <h3 className="text-xl font-heading font-bold mb-4">Languages Spoken</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl">Tamil</span>
              <span className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl">English</span>
              <span className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl">Sinhala (Fluent)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Gallery Section */}
      <section className="mt-20">
        <h2 className="text-3xl font-heading font-bold text-center mb-12">Professional Milestones</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative overflow-hidden rounded-3xl shadow-lg aspect-[4/3] ring-4 ring-white">
            <img 
              src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop" 
              alt="Mohamed Asarudeen Speaking" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              title="Your photo at the podium speaking"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
              <div className="text-white">
                <span className="text-primary font-bold text-xs uppercase tracking-widest mb-2 block">Leadership</span>
                <h4 className="text-xl font-heading font-bold">Inspiring Through Speech</h4>
                <p className="text-sm text-slate-300 mt-2">Leading discussions on ICT and education for local schools.</p>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-3xl shadow-lg aspect-[4/3] ring-4 ring-white">
            <img 
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop" 
              alt="Award Ceremony" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              title="Your award ceremony recognition"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-8">
              <div className="text-white">
                <span className="text-accent font-bold text-xs uppercase tracking-widest mb-2 block">Recognition</span>
                <h4 className="text-xl font-heading font-bold">Awarded Excellence</h4>
                <p className="text-sm text-slate-300 mt-2">Recognized at the An-Najah Academy Awarding Ceremony 2024.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

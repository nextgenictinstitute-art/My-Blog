
import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { ContactFormData } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Validate form
      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        throw new Error("Please fill in all fields.");
      }

      const now = new Date();
      const submissionDate = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();

      // Constructing the mailto link with the requested details
      const subjectLine = encodeURIComponent(formData.subject);
      const bodyContent = encodeURIComponent(
        `Sender’s Name: ${formData.name}\n` +
        `Sender’s Email: ${formData.email}\n` +
        `Date and Time of Submission: ${submissionDate}\n\n` +
        `Message Content:\n${formData.message}`
      );
      
      const mailtoUrl = `mailto:${SOCIAL_LINKS.email}?subject=${subjectLine}&body=${bodyContent}`;
      
      // Open the user's default email client
      window.location.href = mailtoUrl;

      // Simulate successful "trigger" of the email client
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Hide success message after 5 seconds
        setTimeout(() => setShowSuccess(false), 5000);
      }, 800);

    } catch (err: any) {
      setError(err.message || "An error occurred while trying to send the message.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div>
          <h1 className="text-4xl font-heading font-bold text-textPrimary mb-8">Get in Touch</h1>
          <p className="text-xl text-textSecondary mb-12">
            Whether you're looking for ICT training, hardware support, or just want to discuss educational technology, I'm here to help.
          </p>

          <div className="space-y-6">
            <a 
              href={SOCIAL_LINKS.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center p-6 bg-green-50 rounded-2xl border border-green-100 hover:shadow-md transition-shadow group"
            >
              <div className="bg-green-500 text-white p-4 rounded-xl mr-5">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <h4 className="font-heading font-bold text-green-900">Chat on WhatsApp</h4>
                <p className="text-green-700 text-sm">Send a quick message for support</p>
              </div>
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </a>

            <a 
              href={SOCIAL_LINKS.maps} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center p-6 bg-blue-50 rounded-2xl border border-blue-100 hover:shadow-md transition-shadow group"
            >
              <div className="bg-primary text-white p-4 rounded-xl mr-5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <h4 className="font-heading font-bold text-blue-900">Ar Printers - Mukkarawewa</h4>
                <p className="text-blue-700 text-sm">Find me on Google Maps</p>
              </div>
              <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="p-5 bg-white border border-slate-100 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Email</p>
                <p className="text-textPrimary font-medium break-all">{SOCIAL_LINKS.email}</p>
              </div>
              <div className="p-5 bg-white border border-slate-100 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Phone</p>
                <p className="text-textPrimary font-medium">{SOCIAL_LINKS.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-2xl font-heading font-bold mb-6">Send a Message</h3>
            
            {showSuccess && (
              <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 mb-6 font-medium animate-pulse">
                Thank you for contacting us. Your message has been sent successfully.
              </div>
            )}

            {error && (
              <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 mb-6 font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-textSecondary mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" 
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-textSecondary mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" 
                  placeholder="name@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-textSecondary mb-2">Subject</label>
              <input 
                type="text" 
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-background border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" 
                placeholder="How can I help you?"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-textSecondary mb-2">Message</label>
              <textarea 
                name="message"
                required
                rows={6} 
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-background border border-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                placeholder="Type your message here..."
              ></textarea>
            </div>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Processing...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

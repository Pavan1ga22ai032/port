import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, MapPin, Send, MessageCircle } from 'lucide-react';
import { PortfolioData } from '../types';

interface ContactProps {
  personalInfo: PortfolioData['personalInfo'];
}

export function Contact({ personalInfo }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Mail className="text-blue-400 mr-3" size={40} />
            <h2 className="text-4xl font-bold">Get In Touch</h2>
          </div>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Ready to collaborate on innovative AI/ML projects or discuss opportunities? Let's connect!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-blue-300">Contact Information</h3>
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/15 transition-colors">
                  <Phone className="text-blue-400 flex-shrink-0" size={20} />
                  <div>
                    <span className="block text-blue-200 text-sm">Phone</span>
                    <span className="font-medium text-sm md:text-base">{personalInfo.phone}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/15 transition-colors">
                  <Mail className="text-blue-400 flex-shrink-0" size={20} />
                  <div>
                    <span className="block text-blue-200 text-sm">Primary Email</span>
                    <span className="font-medium text-sm md:text-base break-all">{personalInfo.emails.gmail}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/15 transition-colors">
                  <Mail className="text-blue-400 flex-shrink-0" size={20} />
                  <div>
                    <span className="block text-blue-200 text-sm">Academic Email</span>
                    <span className="font-medium text-sm md:text-base break-all">{personalInfo.emails.microsoft}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/15 transition-colors">
                  <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <span className="block text-blue-200 text-sm">Location</span>
                    <span className="font-medium text-sm md:text-base">{personalInfo.address}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-blue-300">Connect With Me</h3>
              <div className="flex space-x-4">
                <a
                  href={`https://${personalInfo.social.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors group"
                >
                  <Github className="text-white group-hover:text-blue-400 transition-colors" size={24} />
                </a>
                <a
                  href={`https://${personalInfo.social.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors group"
                >
                  <Linkedin className="text-white group-hover:text-blue-200 transition-colors" size={24} />
                </a>
                <a
                  href={`mailto:${personalInfo.emails.gmail}`}
                  className="p-4 bg-red-600 rounded-lg hover:bg-red-500 transition-colors group"
                >
                  <MessageCircle className="text-white group-hover:text-red-200 transition-colors" size={24} />
                </a>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <h4 className="text-lg font-bold mb-3 text-blue-300">Available For</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Full-time AI/ML Engineering positions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Freelance AI/ML consulting projects</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Research collaborations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Speaking engagements</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-6 text-blue-300">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-blue-400 focus:outline-none text-white placeholder-gray-400"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-blue-200 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-blue-400 focus:outline-none text-white placeholder-gray-400"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-blue-400 focus:outline-none text-white placeholder-gray-400"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-200 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-blue-400 focus:outline-none text-white placeholder-gray-400 resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
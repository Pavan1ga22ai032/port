import React from 'react';
import { MapPin, Phone, Mail, Github, Linkedin, Download, Edit } from 'lucide-react';
import { ImageUpload } from './ImageUpload';
import { PortfolioData } from '../types';

interface HeroProps {
  data: PortfolioData;
  onProfileImageUpdate: (image: string) => void;
  isEditing: boolean;
  onToggleEdit: () => void;
}

export function Hero({ data, onProfileImageUpdate, isEditing, onToggleEdit }: HeroProps) {
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Profile Image Section */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              {isEditing ? (
                <ImageUpload
                  onImageSelect={onProfileImageUpdate}
                  currentImage={data.profileImage}
                  circular={true}
                  placeholder="Upload Profile Photo"
                  className="animate-fade-in"
                />
              ) : (
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 backdrop-blur-sm">
                  {data.profileImage ? (
                    <img 
                      src={data.profileImage} 
                      alt={data.personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white">
                        {data.personalInfo.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>
              )}
              
              {/* Edit Button */}
              <button
                onClick={onToggleEdit}
                className="absolute -bottom-2 -right-2 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 hover:text-blue-600"
              >
                <Edit size={20} />
              </button>
            </div>
          </div>

          {/* Content Section */}
          <div className="text-white space-y-4 md:space-y-6 order-2 lg:order-1">
            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight animate-slide-up text-center lg:text-left">
                {data.personalInfo.name}
              </h1>
              <h2 className="text-lg md:text-xl lg:text-2xl text-blue-100 font-medium animate-slide-up-delay text-center lg:text-left">
                {data.personalInfo.title}
              </h2>
            </div>

            <p className="text-base md:text-lg text-blue-50 leading-relaxed max-w-2xl animate-fade-in-delay text-center lg:text-left">
              {data.personalInfo.summary.substring(0, 300)}...
            </p>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 pt-4 md:pt-6">
              <div className="flex items-center space-x-3">
                <Phone className="text-blue-300" size={20} />
                <span className="text-blue-100 text-sm md:text-base">{data.personalInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-blue-300" size={20} />
                <span className="text-blue-100 text-sm md:text-base break-all">{data.personalInfo.emails.gmail}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Github className="text-blue-300" size={20} />
                <a 
                  href={`https://${data.personalInfo.social.github}`} 
                  className="text-blue-100 hover:text-white transition-colors text-sm md:text-base"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  GitHub Profile
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Linkedin className="text-blue-300" size={20} />
                <a 
                  href={`https://${data.personalInfo.social.linkedin}`} 
                  className="text-blue-100 hover:text-white transition-colors text-sm md:text-base"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-4">
              <MapPin className="text-blue-300 flex-shrink-0" size={20} />
              <span className="text-blue-100 text-sm md:text-base">{data.personalInfo.address}</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 md:pt-8">
              <button className="px-6 md:px-8 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-blue-50 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl">
                <Download size={20} />
                <span>Download Resume</span>
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 md:px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition-all duration-200 text-center"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
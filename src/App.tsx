import React, { useEffect, useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { Hobbies } from './components/Hobbies';
import { Contact } from './components/Contact';
import { useLocalStorage } from './hooks/useLocalStorage';
import { initialPortfolioData } from './data/portfolioData';
import { PortfolioData, Certificate, Education as EducationType, Project } from './types';

function App() {
  const [data, setData] = useLocalStorage<PortfolioData>('portfolio-data', initialPortfolioData);
  const [activeSection, setActiveSection] = useState('hero');
  const [isEditing, setIsEditing] = useState(false);

  // Scroll spy for navigation
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'education', 'projects', 'certificates', 'achievements', 'skills', 'hobbies', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const updateProfileImage = (image: string) => {
    setData(prev => ({ ...prev, profileImage: image }));
  };

  const updateEducation = (id: string, field: keyof EducationType, value: string) => {
    setData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(project => 
        project.id === id ? { ...project, [field]: value } : project
      )
    }));
  };

  const updateCertificate = (id: string, field: keyof Certificate, value: string) => {
    setData(prev => ({
      ...prev,
      certificates: prev.certificates.map(cert => 
        cert.id === id ? { ...cert, [field]: value } : cert
      )
    }));
  };

  const addCertificate = () => {
    const newCertificate: Certificate = {
      id: Date.now().toString(),
      title: 'New Certificate',
      organization: 'Organization Name',
      date: new Date().getFullYear().toString(),
      description: 'Certificate description...',
      image: ''
    };
    
    setData(prev => ({
      ...prev,
      certificates: [...prev.certificates, newCertificate]
    }));
  };

  const removeCertificate = (id: string) => {
    setData(prev => ({
      ...prev,
      certificates: prev.certificates.filter(cert => cert.id !== id)
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activeSection={activeSection} />
      
      <main className="pt-16">
        <Hero 
          data={data} 
          onProfileImageUpdate={updateProfileImage}
          isEditing={isEditing}
          onToggleEdit={() => setIsEditing(!isEditing)}
        />
        
        <Education 
          education={data.education}
          onUpdateEducation={updateEducation}
        />
        
        <Projects 
          projects={data.projects}
          onUpdateProject={updateProject}
        />
        
        <Certificates 
          certificates={data.certificates}
          onUpdateCertificate={updateCertificate}
          onAddCertificate={addCertificate}
          onRemoveCertificate={removeCertificate}
        />
        
        <Achievements achievements={data.achievements} />
        
        <Skills skills={data.skills} />
        
        <Hobbies hobbies={data.hobbies} languages={data.languages} />
        
        <Contact personalInfo={data.personalInfo} />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 Pavan Kumar R. Built with React, TypeScript, and Tailwind CSS.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            All uploaded certificates and data persist locally and remain private to you.
          </p>
        </div>
      </footer>

      <style>{`
        * {
          font-family: 'Times New Roman', serif !important;
        }
        
        body {
          font-family: 'Times New Roman', serif !important;
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-slide-up-delay {
          animation: slide-up 1s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default App;
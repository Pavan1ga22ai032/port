import React, { useState } from 'react';
import { FileText, Plus, Calendar, Building, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { ImageUpload } from './ImageUpload';
import { Certificate } from '../types';

interface CertificatesProps {
  certificates: Certificate[];
  onUpdateCertificate: (id: string, field: keyof Certificate, value: string) => void;
  onAddCertificate: () => void;
  onRemoveCertificate: (id: string) => void;
}

export function Certificates({ 
  certificates, 
  onUpdateCertificate, 
  onAddCertificate,
  onRemoveCertificate 
}: CertificatesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCertificate = () => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  const prevCertificate = () => {
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  if (certificates.length === 0) {
    return (
      <section id="certificates" className="py-20 bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <FileText className="text-green-600 mr-3" size={40} />
              <h2 className="text-4xl font-bold text-gray-800">Certifications</h2>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
              Professional certifications and workshop completions
            </p>
            <button
              onClick={onAddCertificate}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Plus size={20} />
              <span>Add Your First Certificate</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="certificates" className="py-20 bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <FileText className="text-green-600 mr-3" size={40} />
            <h2 className="text-4xl font-bold text-gray-800">Certifications</h2>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Professional certifications and workshop completions
          </p>
        </div>

        {/* Certificate Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Certificate Image */}
                <div className="space-y-4">
                  <ImageUpload
                    onImageSelect={(base64) => onUpdateCertificate(certificates[currentIndex].id, 'image', base64)}
                    currentImage={certificates[currentIndex].image}
                    placeholder="Upload Certificate"
                    className="w-full h-80"
                  />
                  
                  <button
                    onClick={onRemoveCertificate ? () => onRemoveCertificate(certificates[currentIndex].id) : undefined}
                    className="w-full px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Trash2 size={16} />
                    <span>Remove Certificate</span>
                  </button>
                </div>

                {/* Certificate Details */}
                <div className="space-y-6">
                  <div>
                    <input
                      type="text"
                      value={certificates[currentIndex].title}
                      onChange={(e) => onUpdateCertificate(certificates[currentIndex].id, 'title', e.target.value)}
                      placeholder="Certificate Title"
                     className="w-full h-96 md:h-[500px]"
                    />
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Building className="text-green-600" size={20} />
                        <input
                          type="text"
                          value={certificates[currentIndex].organization}
                          onChange={(e) => onUpdateCertificate(certificates[currentIndex].id, 'organization', e.target.value)}
                          placeholder="Organization"
                          className="text-green-600 font-medium bg-transparent border-b border-gray-200 focus:border-green-600 outline-none flex-1"
                        />
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Calendar className="text-green-600" size={20} />
                        <input
                          type="text"
                          value={certificates[currentIndex].date}
                          onChange={(e) => onUpdateCertificate(certificates[currentIndex].id, 'date', e.target.value)}
                          placeholder="Date"
                          className="text-green-600 font-medium bg-transparent border-b border-gray-200 focus:border-green-600 outline-none flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  <textarea
                    value={certificates[currentIndex].description}
                    onChange={(e) => onUpdateCertificate(certificates[currentIndex].id, 'description', e.target.value)}
                    placeholder="Certificate description..."
                    rows={4}
                    className="w-full text-gray-700 leading-relaxed bg-gray-50 border border-gray-200 rounded-lg p-4 focus:border-green-600 outline-none resize-none"
                  />

                  {/* Certificate Counter */}
                  <div className="bg-green-100 rounded-lg p-4">
                    <div className="text-center">
                      <span className="text-green-800 font-semibold">
                        Certificate {currentIndex + 1} of {certificates.length}
                      </span>
                    </div>
                    <div className="flex justify-center space-x-2 mt-2">
                      {certificates.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            idx === currentIndex ? 'bg-green-600' : 'bg-green-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          {certificates.length > 1 && (
            <>
              <button
                onClick={prevCertificate}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 hover:text-green-600"
              >
                <ChevronLeft size={24} />
              </button>
              
              <button
                onClick={nextCertificate}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 text-gray-600 hover:text-green-600"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {/* Add Certificate Button */}
        <div className="text-center mt-12">
          <button
            onClick={onAddCertificate}
            className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 mx-auto shadow-lg hover:shadow-xl"
          >
            <Plus size={20} />
            <span>Add Another Certificate</span>
          </button>
        </div>
      </div>
    </section>
  );
}
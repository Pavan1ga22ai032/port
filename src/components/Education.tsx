import React from 'react';
import { GraduationCap, MapPin, Calendar, Upload, Award } from 'lucide-react';
import { ImageUpload } from './ImageUpload';
import { Education as EducationType } from '../types';

interface EducationProps {
  education: EducationType[];
  onUpdateEducation: (id: string, field: keyof EducationType, value: string) => void;
}

export function Education({ education, onUpdateEducation }: EducationProps) {
  return (
    <section id="education" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="text-blue-600 mr-3" size={40} />
            <h2 className="text-4xl font-bold text-gray-800">Education</h2>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            My academic journey in AI/ML and foundational education
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div 
              key={edu.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-6 items-start">
                  {/* Marks Card Upload */}
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-full">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Marks Card
                      </label>
                      <ImageUpload
                        onImageSelect={(base64) => onUpdateEducation(edu.id, 'marksCard', base64)}
                        currentImage={edu.marksCard}
                        placeholder="Upload Marks Card"
                       className="w-full h-80 md:h-96"
                      />
                    </div>
                  </div>

                  {/* Education Details */}
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {edu.institution}
                      </h3>
                      <p className="text-lg font-medium text-blue-600 mb-2">
                        {edu.degree}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin size={16} className="text-blue-500" />
                        <span className="text-sm">{edu.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar size={16} className="text-blue-500" />
                        <span className="text-sm">{edu.duration}</span>
                      </div>
                    </div>

                    {/* Performance */}
                    {(edu.cgpa || edu.percentage) && (
                      <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-lg w-fit">
                        <Award className="text-green-600" size={20} />
                        <span className="font-semibold text-green-700">
                          {edu.cgpa || edu.percentage}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Animated Border */}
              <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { Heart, Globe, Palette, Music, BookOpen, Camera } from 'lucide-react';

interface HobbiesProps {
  hobbies: string[];
  languages: Array<{
    name: string;
    proficiency: string;
  }>;
}

const hobbyIcons = [
  Palette, Music, BookOpen, Camera, Heart, Globe
];

const proficiencyColors = {
  'Native': 'bg-green-500',
  'Mother Tongue': 'bg-green-500',
  'Professional': 'bg-blue-500',
  'Limited': 'bg-yellow-500',
  'Conversational': 'bg-orange-500'
};

export function Hobbies({ hobbies, languages }: HobbiesProps) {
  return (
    <section id="hobbies" className="py-20 bg-gradient-to-br from-pink-50 to-purple-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Heart className="text-pink-600 mr-3" size={40} />
            <h2 className="text-4xl font-bold text-gray-800">Interests & Languages</h2>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Personal interests, cultural activities, and language proficiencies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Hobbies & Interests */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <Palette className="text-pink-600 mr-3" size={28} />
              Hobbies & Interests
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {hobbies.map((hobby, index) => {
                const Icon = hobbyIcons[index % hobbyIcons.length];
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group cursor-default border border-pink-100 hover:border-pink-300"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg group-hover:scale-110 transition-transform">
                        <Icon className="text-pink-600" size={20} />
                      </div>
                      <span className="font-medium text-gray-800 group-hover:text-pink-600 transition-colors">
                        {hobby}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cultural Achievements */}
            <div className="mt-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-6 text-white">
              <h4 className="text-lg font-bold mb-3 flex items-center">
                <Music className="mr-2" size={20} />
                Cultural Excellence
              </h4>
              <p className="text-pink-100 leading-relaxed">
                Secured 1st prize in 3 cultural events including Mime and Theatre. 
                Active member of FOLK (Friend of Lord Krishna) – ISKCON Bangalore Youth Wing.
                Passionate about Kannada literature and creative expression.
              </p>
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <Globe className="text-purple-600 mr-3" size={28} />
              Language Proficiency
            </h3>
            
            <div className="space-y-4">
              {languages.map((language, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group border border-purple-100"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                        <span className="font-bold text-purple-600">
                          {language.name.substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 group-hover:text-purple-600 transition-colors">
                          {language.name}
                        </h4>
                        <p className="text-gray-600 text-sm">{language.proficiency}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`w-3 h-3 rounded-full ${
                        proficiencyColors[language.proficiency as keyof typeof proficiencyColors] || 'bg-gray-500'
                      }`} />
                      <div className="flex space-x-1">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const level = language.proficiency === 'Native' || language.proficiency === 'Mother Tongue' ? 5 :
                                      language.proficiency === 'Professional' ? 4 :
                                      language.proficiency === 'Conversational' ? 3 : 2;
                          return (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i < level ? 'bg-purple-500' : 'bg-gray-300'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Language Stats */}
            <div className="mt-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-6 text-white">
              <h4 className="text-lg font-bold mb-3">Multilingual Advantage</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">{languages.length}</div>
                  <div className="text-purple-200 text-sm">Languages</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">3</div>
                  <div className="text-purple-200 text-sm">Native Level</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
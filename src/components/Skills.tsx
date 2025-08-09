import React from 'react';
import { Code2, Wrench, Layers, Settings } from 'lucide-react';

interface SkillsProps {
  skills: {
    programming: string[];
    technologies: string[];
    frameworks: string[];
    tools: string[];
  };
}

export function Skills({ skills }: SkillsProps) {
  const skillCategories = [
    {
      title: 'Programming Languages',
      items: skills.programming,
      icon: Code2,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      title: 'Technologies',
      items: skills.technologies,
      icon: Layers,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50'
    },
    {
      title: 'Frameworks & Libraries',
      items: skills.frameworks,
      icon: Settings,
      gradient: 'from-green-500 to-teal-500',
      bgGradient: 'from-green-50 to-teal-50'
    },
    {
      title: 'Tools & Platforms',
      items: skills.tools,
      icon: Wrench,
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-indigo-50 to-blue-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Code2 className="text-indigo-600 mr-3" size={40} />
            <h2 className="text-4xl font-bold text-gray-800">Technical Skills</h2>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive expertise across programming languages, frameworks, and cutting-edge technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index}
                className={`bg-gradient-to-br ${category.bgGradient} rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 group`}
              >
                <div className="flex items-center mb-6">
                  <div className={`p-3 bg-gradient-to-r ${category.gradient} rounded-xl mr-4`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 md:gap-3">
                  {category.items.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 md:px-4 py-1 md:py-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-700 font-medium text-xs md:text-sm border border-white/20 hover:bg-white hover:scale-105 transition-all duration-200 cursor-default shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-gray-600 text-xs md:text-sm">
                    {category.items.length} skills
                  </span>
                  <div className="flex space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < 4 ? `bg-gradient-to-r ${category.gradient}` : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skill Stats */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Skills Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className={`w-20 h-20 bg-gradient-to-r ${category.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-white text-2xl font-bold">
                    {category.items.length}
                  </span>
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {category.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
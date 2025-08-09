import React from 'react';
import { Code, ExternalLink, Github, Award, Sparkles } from 'lucide-react';
import { ImageUpload } from './ImageUpload';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
  onUpdateProject: (id: string, field: keyof Project, value: any) => void;
}

export function Projects({ projects, onUpdateProject }: ProjectsProps) {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Code className="text-purple-600 mr-3" size={40} />
            <h2 className="text-4xl font-bold text-gray-800">Projects</h2>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Innovative AI/ML solutions and real-world applications
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
            >
              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Project Image */}
                  <div className="space-y-4">
                    <ImageUpload
                      onImageSelect={(base64) => onUpdateProject(project.id, 'image', base64)}
                      currentImage={project.image}
                      placeholder="Project Screenshot"
                      className="w-full h-56 md:h-64"
                    />
                  </div>

                  {/* Project Details */}
                  <div className="md:col-span-2 space-y-3 md:space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors leading-tight">
                        {project.title}
                      </h3>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>

                    <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <Sparkles size={16} className="mr-2 text-purple-500" />
                        <span className="text-sm md:text-base">Tech Stack</span>
                      </h4>
                      <div className="flex flex-wrap gap-1 md:gap-2">
                        {project.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 md:px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs md:text-sm font-medium hover:bg-purple-200 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    {project.achievements && project.achievements.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                          <Award size={16} className="mr-2 text-yellow-500" />
                          <span className="text-sm md:text-base">Key Achievements</span>
                        </h4>
                        <ul className="space-y-1">
                          {project.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></span>
                              <span className="text-gray-700 text-xs md:text-sm">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-4">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 md:px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2 text-sm font-medium"
                        >
                          <span>View Project</span>
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Gradient Border */}
              <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
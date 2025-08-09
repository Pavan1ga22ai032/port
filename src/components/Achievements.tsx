import React from 'react';
import { Trophy, Award, Zap, Star, Users, BookOpen } from 'lucide-react';
import { Achievement } from '../types';

const categoryIcons = {
  hackathon: Trophy,
  competition: Award,
  academic: BookOpen,
  cultural: Users,
  other: Star
};

const categoryColors = {
  hackathon: 'from-yellow-400 to-orange-500',
  competition: 'from-blue-400 to-purple-500',
  academic: 'from-green-400 to-blue-500',
  cultural: 'from-pink-400 to-red-500',
  other: 'from-gray-400 to-gray-600'
};

interface AchievementsProps {
  achievements: Achievement[];
}

export function Achievements({ achievements }: AchievementsProps) {
  const groupedAchievements = achievements.reduce((acc, achievement) => {
    if (!acc[achievement.category]) {
      acc[achievement.category] = [];
    }
    acc[achievement.category].push(achievement);
    return acc;
  }, {} as Record<string, Achievement[]>);

  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-yellow-50 to-orange-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Trophy className="text-yellow-600 mr-3" size={40} />
            <h2 className="text-4xl font-bold text-gray-800">Achievements</h2>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Recognition and awards across hackathons, competitions, and academic excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(groupedAchievements).map(([category, categoryAchievements]) => {
            const Icon = categoryIcons[category as keyof typeof categoryIcons];
            const colorGradient = categoryColors[category as keyof typeof categoryColors];
            
            return (
              <div key={category} className="space-y-6">
                {/* Category Header */}
                <div className={`bg-gradient-to-r ${colorGradient} rounded-2xl p-6 text-white text-center shadow-lg`}>
                  <Icon size={32} className="mx-auto mb-2" />
                  <h3 className="text-xl font-bold capitalize">{category}</h3>
                  <span className="text-sm opacity-90">{categoryAchievements.length} achievements</span>
                </div>

                {/* Achievements List */}
                <div className="space-y-4">
                  {categoryAchievements.map((achievement, idx) => (
                    <div 
                      key={achievement.id}
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 group border border-gray-100"
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`p-2 bg-gradient-to-r ${colorGradient} rounded-lg`}>
                          <Zap className="text-white" size={20} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-800 group-hover:text-yellow-600 transition-colors leading-tight">
                            {achievement.title}
                          </h4>
                          <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Summary */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Achievement Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {Object.entries(groupedAchievements).map(([category, categoryAchievements]) => {
                const Icon = categoryIcons[category as keyof typeof categoryIcons];
                return (
                  <div key={category} className="text-center">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon className="text-yellow-600" size={24} />
                    </div>
                    <div className="text-3xl font-bold text-gray-800 mb-1">
                      {categoryAchievements.length}
                    </div>
                    <div className="text-sm text-gray-600 capitalize">{category}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
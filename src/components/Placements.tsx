import { TrendingUp, Award, Briefcase, Building } from 'lucide-react';

interface PlacementsProps {
  placements: {
    averagePackage: string;
    highestPackage: string;
    placementRate: string;
    topRecruiters: string[];
  };
}

export function Placements({ placements }: PlacementsProps) {
  const stats = [
    { icon: TrendingUp, label: 'Average Package', value: placements.averagePackage, color: 'blue' },
    { icon: Award, label: 'Highest Package', value: placements.highestPackage, color: 'green' },
    { icon: Briefcase, label: 'Placement Rate', value: placements.placementRate, color: 'purple' }
  ];

  return (
    <section id="placements" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Placements</h2>
        <p className="text-gray-600 text-center mb-12">Industry-leading placement records and opportunities</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              blue: 'from-blue-500 to-blue-600',
              green: 'from-green-500 to-green-600',
              purple: 'from-purple-500 to-purple-600'
            }[stat.color];

            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${colorClasses} rounded-lg p-8 text-white shadow-lg hover:shadow-xl transition transform hover:-translate-y-1`}
              >
                <Icon className="h-10 w-10 mb-4 opacity-90" />
                <p className="text-sm font-medium mb-2 opacity-90">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 rounded-lg p-8">
          <div className="flex items-center mb-6">
            <Building className="h-6 w-6 text-blue-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Top Recruiters</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {placements.topRecruiters.map((recruiter, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition"
              >
                <p className="font-semibold text-gray-800">{recruiter}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

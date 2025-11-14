import { Building2, Users, Award, Calendar } from 'lucide-react';

interface OverviewProps {
  overview: {
    description: string;
    established: string;
    accreditation: string;
    students: string;
    faculty: string;
  };
}

export function Overview({ overview }: OverviewProps) {
  const stats = [
    { icon: Calendar, label: 'Established', value: overview.established },
    { icon: Award, label: 'Accreditation', value: overview.accreditation },
    { icon: Users, label: 'Students', value: overview.students },
    { icon: Building2, label: 'Faculty Members', value: overview.faculty }
  ];

  return (
    <section id="overview" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Overview</h2>

        <p className="text-lg text-gray-700 mb-12 text-center max-w-4xl mx-auto leading-relaxed">
          {overview.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <Icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import * as Icons from 'lucide-react';

interface Facility {
  name: string;
  icon: string;
  description: string;
}

interface FacilitiesProps {
  facilities: Facility[];
}

export function Facilities({ facilities }: FacilitiesProps) {
  return (
    <section id="facilities" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">World-Class Facilities</h2>
        <p className="text-gray-600 text-center mb-12">State-of-the-art infrastructure for holistic development</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => {
            const IconComponent = (Icons as any)[facility.icon] || Icons.Building;

            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg p-3 w-fit mb-4">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{facility.name}</h3>
                <p className="text-gray-600 leading-relaxed">{facility.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

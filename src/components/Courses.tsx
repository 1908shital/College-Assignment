import { BookOpen, Clock, CheckCircle } from 'lucide-react';

interface Course {
  name: string;
  duration: string;
  eligibility: string;
}

interface CoursesProps {
  courses: Course[];
}

export function Courses({ courses }: CoursesProps) {
  return (
    <section id="courses" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Courses Offered</h2>
        <p className="text-gray-600 text-center mb-12">Explore our diverse range of academic programs</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 rounded-lg p-3">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 ml-3">{course.name}</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <Clock className="h-5 w-5 mr-2 text-gray-500" />
                  <span className="text-sm">Duration: <span className="font-semibold">{course.duration}</span></span>
                </div>

                <div className="flex items-start text-gray-700">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Eligibility: <span className="font-semibold">{course.eligibility}</span></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

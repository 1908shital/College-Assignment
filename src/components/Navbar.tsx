import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';

interface NavbarProps {
  universityName: string;
  universityId: string;
}

export function Navbar({ universityName, universityId }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={`/${universityId}`} className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">{universityName}</span>
          </Link>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('overview')} className="text-gray-700 hover:text-blue-600 transition">
              Overview
            </button>
            <button onClick={() => scrollToSection('courses')} className="text-gray-700 hover:text-blue-600 transition">
              Courses
            </button>
            <button onClick={() => scrollToSection('placements')} className="text-gray-700 hover:text-blue-600 transition">
              Placements
            </button>
            <button onClick={() => scrollToSection('facilities')} className="text-gray-700 hover:text-blue-600 transition">
              Facilities
            </button>
            <button onClick={() => scrollToSection('apply')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Apply Now
            </button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button onClick={() => scrollToSection('overview')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-50">
              Overview
            </button>
            <button onClick={() => scrollToSection('courses')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-50">
              Courses
            </button>
            <button onClick={() => scrollToSection('placements')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-50">
              Placements
            </button>
            <button onClick={() => scrollToSection('facilities')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-50">
              Facilities
            </button>
            <button onClick={() => scrollToSection('apply')} className="block w-full text-left px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg mx-3">
              Apply Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

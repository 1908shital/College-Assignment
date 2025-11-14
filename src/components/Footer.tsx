import { Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  universityName: string;
}

export function Footer({ universityName }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{universityName}</h3>
            <p className="text-gray-400">
              Empowering students to achieve excellence through quality education and innovative learning.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#overview" className="hover:text-white transition">Overview</a></li>
              <li><a href="#courses" className="hover:text-white transition">Courses</a></li>
              <li><a href="#placements" className="hover:text-white transition">Placements</a></li>
              <li><a href="#facilities" className="hover:text-white transition">Facilities</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3" />
                <span>info@{universityName.toLowerCase().replace(/\s+/g, '')}.edu</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3" />
                <span>+91 1800-XXX-XXXX</span>
              </li>
              <li className="flex items-center">
                <MapPin className="h-5 w-5 mr-3" />
                <span>Campus Address, City, State</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} {universityName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

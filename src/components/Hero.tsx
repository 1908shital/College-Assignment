import { IndianRupee as DollarSign, Download, Send } from 'lucide-react';

interface HeroProps {
  universityName: string;
  tagline: string;
  heroImage: string;
  onCheckFees: () => void;
  onApplyNow: () => void;
}

export function Hero({ universityName, tagline, heroImage, onCheckFees, onApplyNow }: HeroProps) {
  const handleDownloadBrochure = () => {
    alert('Brochure download will be implemented with actual PDF file');
  };

  return (
    <div className="relative h-[600px] md:h-[700px] overflow-hidden mt-16">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="text-white max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            {universityName}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            {tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onCheckFees}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center justify-center space-x-2 shadow-lg"
            >
              <DollarSign className="h-5 w-5" />
              <span>Check Course-wise Fees</span>
            </button>

            <button
              onClick={handleDownloadBrochure}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center space-x-2 shadow-lg"
            >
              <Download className="h-5 w-5" />
              <span>Download Brochure</span>
            </button>

            <button
              onClick={onApplyNow}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center space-x-2 shadow-lg"
            >
              <Send className="h-5 w-5" />
              <span>Apply Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

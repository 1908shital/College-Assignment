export const universities = {
  mit: {
    id: 'mit',
    name: 'MIT University',
    tagline: 'Leading Innovation in Higher Education',
    heroImage: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=1920',
    overview: {
      description: 'MIT University is a premier institution dedicated to excellence in education, research, and innovation. With state-of-the-art facilities and world-class faculty, we prepare students for global careers.',
      established: '1995',
      accreditation: 'NAAC A+ Grade',
      students: '15,000+',
      faculty: '800+'
    },
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 Years', eligibility: '10+2 with PCM' },
      { name: 'MBA', duration: '2 Years', eligibility: 'Graduation + Entrance Exam' },
      { name: 'M.Tech', duration: '2 Years', eligibility: 'B.Tech + GATE' },
      { name: 'BBA', duration: '3 Years', eligibility: '10+2 Any Stream' },
      { name: 'B.Sc Data Science', duration: '3 Years', eligibility: '10+2 with PCM' },
      { name: 'MCA', duration: '2 Years', eligibility: 'BCA/B.Sc + Entrance Exam' }
    ],
    fees: [
      { course: 'B.Tech Computer Science', minFee: 120000, maxFee: 180000, duration: 'Per Year' },
      { course: 'MBA', minFee: 250000, maxFee: 350000, duration: 'Per Year' },
      { course: 'M.Tech', minFee: 150000, maxFee: 200000, duration: 'Per Year' },
      { course: 'BBA', minFee: 80000, maxFee: 120000, duration: 'Per Year' },
      { course: 'B.Sc Data Science', minFee: 100000, maxFee: 150000, duration: 'Per Year' },
      { course: 'MCA', minFee: 140000, maxFee: 180000, duration: 'Per Year' }
    ],
    placements: {
      averagePackage: '8.5 LPA',
      highestPackage: '45 LPA',
      placementRate: '92%',
      topRecruiters: ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant']
    },
    facilities: [
      { name: 'Smart Classrooms', icon: 'Monitor', description: 'Air-conditioned smart classrooms with modern teaching aids' },
      { name: 'Library', icon: 'Library', description: '50,000+ books, digital resources, and research journals' },
      { name: 'Laboratories', icon: 'FlaskConical', description: 'State-of-the-art labs with latest equipment' },
      { name: 'Sports Complex', icon: 'Dumbbell', description: 'Indoor and outdoor sports facilities' },
      { name: 'Hostel', icon: 'Building2', description: 'Separate hostels for boys and girls with mess facilities' },
      { name: 'Wi-Fi Campus', icon: 'Wifi', description: 'High-speed internet connectivity across campus' }
    ]
  },
  stanford: {
    id: 'stanford',
    name: 'Stanford Institute of Technology',
    tagline: 'Excellence in Education & Research',
    heroImage: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1920',
    overview: {
      description: 'Stanford Institute of Technology is renowned for its commitment to academic excellence and cutting-edge research. We nurture talent and foster innovation to create future leaders.',
      established: '1988',
      accreditation: 'NAAC A++ Grade',
      students: '20,000+',
      faculty: '1000+'
    },
    courses: [
      { name: 'B.Tech Artificial Intelligence', duration: '4 Years', eligibility: '10+2 with PCM' },
      { name: 'MBA Finance', duration: '2 Years', eligibility: 'Graduation + CAT/MAT' },
      { name: 'M.Tech Data Science', duration: '2 Years', eligibility: 'B.Tech + GATE' },
      { name: 'B.Com', duration: '3 Years', eligibility: '10+2 Commerce' },
      { name: 'B.Sc Biotechnology', duration: '3 Years', eligibility: '10+2 with PCB' },
      { name: 'M.Sc Computer Science', duration: '2 Years', eligibility: 'B.Sc CS/IT' }
    ],
    fees: [
      { course: 'B.Tech Artificial Intelligence', minFee: 150000, maxFee: 220000, duration: 'Per Year' },
      { course: 'MBA Finance', minFee: 300000, maxFee: 400000, duration: 'Per Year' },
      { course: 'M.Tech Data Science', minFee: 180000, maxFee: 250000, duration: 'Per Year' },
      { course: 'B.Com', minFee: 60000, maxFee: 90000, duration: 'Per Year' },
      { course: 'B.Sc Biotechnology', minFee: 90000, maxFee: 130000, duration: 'Per Year' },
      { course: 'M.Sc Computer Science', minFee: 120000, maxFee: 160000, duration: 'Per Year' }
    ],
    placements: {
      averagePackage: '10.2 LPA',
      highestPackage: '52 LPA',
      placementRate: '95%',
      topRecruiters: ['IBM', 'Oracle', 'Deloitte', 'KPMG', 'Goldman Sachs', 'JP Morgan', 'Flipkart', 'Paytm']
    },
    facilities: [
      { name: 'Innovation Lab', icon: 'Lightbulb', description: 'Dedicated space for research and innovation projects' },
      { name: 'Digital Library', icon: 'BookOpen', description: 'E-library with access to international journals' },
      { name: 'Research Centers', icon: 'Microscope', description: 'Advanced research facilities across disciplines' },
      { name: 'Auditorium', icon: 'Theater', description: '2000-seater air-conditioned auditorium' },
      { name: 'Cafeteria', icon: 'Coffee', description: 'Multi-cuisine cafeteria with hygienic food' },
      { name: 'Medical Center', icon: 'HeartPulse', description: '24/7 medical facility with qualified doctors' }
    ]
  }
};

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

export const intakeYears = ['2025', '2026', '2027'];

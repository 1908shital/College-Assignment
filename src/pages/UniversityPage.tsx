import { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { universities } from '../data/universities';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Overview } from '../components/Overview';
import { Courses } from '../components/Courses';
import { Placements } from '../components/Placements';
import { Facilities } from '../components/Facilities';
import { LeadForm } from '../components/LeadForm';
import { Footer } from '../components/Footer';
import { FeeModal } from '../components/FeeModal';
import { HeroSkeleton, SectionSkeleton } from '../components/Skeleton';

export function UniversityPage() {
  const { universityId } = useParams<{ universityId: string }>();
  const [loading, setLoading] = useState(true);
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, [universityId]);

  if (!universityId || !(universityId in universities)) {
    return <Navigate to="/mit" replace />;
  }

  const university = universities[universityId as keyof typeof universities];

  useEffect(() => {
    document.title = `${university.name} - ${university.tagline}`;
  }, [university.name, university.tagline]);

  const scrollToApply = () => {
    const element = document.getElementById('apply');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar universityName={university.name} universityId={universityId} />
        <HeroSkeleton />
        <SectionSkeleton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar universityName={university.name} universityId={universityId} />

      <Hero
        universityName={university.name}
        tagline={university.tagline}
        heroImage={university.heroImage}
        onCheckFees={() => setIsFeeModalOpen(true)}
        onApplyNow={scrollToApply}
      />

      <Overview overview={university.overview} />

      <Courses courses={university.courses} />

      <Placements placements={university.placements} />

      <Facilities facilities={university.facilities} />

      <LeadForm
        universityId={universityId}
        universityName={university.name}
        courses={university.courses}
      />

      <Footer universityName={university.name} />

      <FeeModal
        isOpen={isFeeModalOpen}
        onClose={() => setIsFeeModalOpen(false)}
        fees={university.fees}
        universityName={university.name}
      />
    </div>
  );
}

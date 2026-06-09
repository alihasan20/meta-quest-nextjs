// src/app/page.tsx
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AppSlider from '@/components/AppSlider';
import BentoGrid from '@/components/BentoGrid';
import Safety from '@/components/Safety';
import Compare from '@/components/Compare';
import MakeQuestYours from '@/components/MakeQuestYours';
import AmplifyMagic from '@/components/AmplifyMagic';
import EnhanceExperience from '@/components/EnhanceExperience';
import Footer from '@/components/Footer';
import CategoryNav from '@/components/CategoryNav';

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-meta-blue selection:text-white">
      {/* 1. The sticky top navigation */}
      <Navbar />
      <CategoryNav />
      
      {/* 2. The main hero section */}
      <Hero />
      
      {/* 3. The interactive app carousel we just built */}
      <AppSlider />

      <MakeQuestYours />
      
      {/* 4. The asymmetric bento box feature grid */}
      <BentoGrid />
      
      {/* 5. The split layout safety section */}
      <Safety />
      
      {/* 6. The bottom product comparison cards */}
      <Compare />

      <AmplifyMagic />
      <EnhanceExperience />
      <Footer />
    </main>
  );
}
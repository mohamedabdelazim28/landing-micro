import { Navbar } from '@/components/navbar';
import { HeroSlider } from '@/components/hero-slider';
import { Footer } from '@/components/footer';
import AboutUs from '@/components/AboutUs/AboutUs';
import ChooseTrack from '@/components/ChooseTrack/ChooseTrack';
import TopPlayer from '@/components/TopPlayer/TopPlayer';
import ReadyProveYourself from '@/components/ReadyProveYourself/ReadyProveYourself';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <HeroSlider />
      <AboutUs />
      <ChooseTrack />
      <TopPlayer />
      <ReadyProveYourself />
      <Footer />
    </main>
  );
}

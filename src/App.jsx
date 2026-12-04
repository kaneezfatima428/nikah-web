import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShayariSection } from './components/ShayariSection';
import { GallerySection } from './components/GallerySection';
import { ClosingShayariSection } from './components/ClosingShayariSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAF3E0] selection:bg-[#D4AF37]/30 selection:text-[#F5D061]">
      <Navbar />
      <main>
        <HeroSection />
        <ShayariSection />
        <GallerySection />
        <ClosingShayariSection />
      </main>
    </div>
  );
}

export default App;

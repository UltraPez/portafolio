import { Footer } from './Footer.jsx';
import { Navbar } from './Navbar.jsx';
import { VisualThread } from './VisualThread.jsx';
import { ScrollProgress } from '../ui/ScrollProgress.jsx';

// Structural wrapper (Decision per 06_COMPONENT_SPECIFICATION "MainLayout").
// `pt-16` matches Navbar's fixed `h-16` so the first section never sits
// underneath it.
export function MainLayout({ children }) {
  return (
    <>
      <ScrollProgress />
      <VisualThread />
      <Navbar />
      <main className="relative pt-16">{children}</main>
      <Footer />
    </>
  );
}

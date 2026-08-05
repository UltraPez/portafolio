import { MainLayout } from './components/layout/MainLayout.jsx';
import { useTheme } from './hooks/useTheme.js';

function App() {
  useTheme();

  return (
    <div className="min-h-screen bg-background text-text">
      <MainLayout />
    </div>
  );
}

export default App;

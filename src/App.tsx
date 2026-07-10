import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider } from './context/TaskContext';
import { ToastProvider } from './context/ToastContext';
import { ToastViewport } from './components/UI/Toast';
import { FallingPetals } from './components/UI/FallingPetals';
import { Home } from './pages/Home/Home';

export default function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <ToastProvider>
          <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-sakura-white via-sakura-pink/40 to-sakura-white dark:from-night-bg dark:via-night-card/30 dark:to-night-bg">
            <FallingPetals count={12} />
            <div className="relative z-10">
              <Home />
            </div>
            <ToastViewport />
          </div>
        </ToastProvider>
      </TaskProvider>
    </ThemeProvider>
  );
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'kalki-ui/styles.css';
import { Toaster } from 'kalki-ui-toast';
import App from './App';
import './index.css';
import { ThemeProvider, useTheme } from './components/context/ThemeContext';
import { useToastConfigStore } from './store/useToastConfigStore';

function RootShell() {
  const { theme } = useTheme();
  const cfg = useToastConfigStore();

  const resolvedTheme = cfg.themeOverride === 'sync' ? theme : cfg.themeOverride;

  return (
    <>
      <App />
      <Toaster
        position={cfg.position}
        theme={resolvedTheme}
        expand={cfg.expand}
        richColors={cfg.richColors}
        invert={cfg.invert}
        showClose={cfg.showClose}
        showIcon={cfg.showIcon}
        showProgress={cfg.showProgress}
        pauseOnHover={cfg.pauseOnHover}
        pauseOnFocusLoss={cfg.pauseOnFocusLoss}
        dismissible={cfg.dismissible}
        rounded={cfg.rounded}
        dedupe={cfg.dedupe}
        swipeDirection={cfg.swipeDirection}
        dir={cfg.dir}
        duration={cfg.duration}
        visibleToasts={cfg.visibleToasts}
        offset={cfg.offset}
        gap={cfg.gap}
        hotkey={cfg.hotkey}
      />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <RootShell />
    </ThemeProvider>
  </StrictMode>
);

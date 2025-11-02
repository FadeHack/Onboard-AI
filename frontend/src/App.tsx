// src/App.tsx
import AppRoutes from '@/routes';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="onboardai-theme">
      <AppRoutes />
      <Toaster richColors />
    </ThemeProvider>
  );
}

export default App;
import { JarvisAssistant } from './components/JarvisAssistant';
import { ThemeProvider } from 'next-themes';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="min-h-screen w-full bg-background">
        <JarvisAssistant />
      </div>
    </ThemeProvider>
  );
}

export default App;

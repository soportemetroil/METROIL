
import React, { useState, useCallback } from 'react';
import { generateMascotImage } from './services/geminiService';
import { MetrologyIcon, SparklesIcon } from './components/icons';
import { LoadingSpinner } from './components/LoadingSpinner';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [mascotImageUrl, setMascotImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateMascot = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setMascotImageUrl(null);

    try {
      const imageUrl = await generateMascotImage();
      setMascotImageUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setError('Failed to generate mascot. The AI might be busy, please try again in a moment.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-sky-400 tracking-tight">Metrology Mascot Generator</h1>
          <p className="mt-4 text-lg text-slate-400">
            Create a unique humanoid mascot for your calibration software using AI.
          </p>
        </header>

        <main className="bg-slate-800/50 rounded-xl shadow-2xl shadow-sky-900/20 ring-1 ring-white/10">
          <div className="aspect-[16/10] w-full flex items-center justify-center p-6">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center gap-4 text-slate-400">
                <LoadingSpinner />
                <span className="text-lg animate-pulse">Calibrating the art-bots...</span>
              </div>
            ) : error ? (
              <div className="text-center text-red-400 bg-red-900/20 p-6 rounded-lg">
                <h3 className="font-bold text-xl mb-2">An Error Occurred</h3>
                <p>{error}</p>
              </div>
            ) : mascotImageUrl ? (
              <img
                src={mascotImageUrl}
                alt="Generated Metrology Mascot"
                className="w-full h-full object-contain rounded-lg shadow-lg"
              />
            ) : (
              <div className="text-center text-slate-500 flex flex-col items-center gap-4">
                <MetrologyIcon className="w-24 h-24" />
                <h2 className="text-2xl font-semibold">Your Mascot Awaits</h2>
                <p>Click the button below to bring your new mascot to life.</p>
              </div>
            )}
          </div>
          <div className="p-6 bg-slate-900/50 rounded-b-xl border-t border-slate-700">
            <button
              onClick={handleGenerateMascot}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 text-lg font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-sky-500/50 transform hover:scale-105 active:scale-100 disabled:scale-100"
            >
              <SparklesIcon className="w-6 h-6" />
              {isLoading ? 'Generating...' : (mascotImageUrl ? 'Generate Another' : 'Generate Mascot')}
            </button>
          </div>
        </main>

        <footer className="text-center mt-8">
          <p className="text-sm text-slate-600">Powered by Gemini AI</p>
        </footer>
      </div>
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { Sparkles, Youtube, Copy, Check, TrendingUp, DollarSign, Repeat, AlertCircle } from 'lucide-react';
import { AppState, GeneratedTitle } from './types';
import { generateShortsTitles } from './services/geminiService';

// --- Helper Components ---

const Header: React.FC = () => (
  <header className="py-8 border-b border-white/10 bg-[#0f0f0f]/80 backdrop-blur-md sticky top-0 z-50">
    <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
      <div className="flex items-center gap-2 group">
        <div className="bg-red-600 p-2 rounded-lg group-hover:bg-red-500 transition-colors">
          <Youtube className="text-white w-6 h-6" />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight">Shorts<span className="text-red-500">Flow</span></h1>
      </div>
      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
        <a href="#why-it-works" className="hover:text-white transition-colors cursor-pointer">How it works</a>
        <a href="#seo-content" className="hover:text-white transition-colors cursor-pointer">Growth Guide</a>
      </div>
    </div>
  </header>
);

const TitleCard: React.FC<{ title: GeneratedTitle }> = ({ title }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(title.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group bg-[#1e1e1e] hover:bg-[#2a2a2a] border border-white/5 p-4 rounded-xl transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] uppercase font-bold tracking-widest text-red-500 bg-red-500/10 px-2 py-0.5 rounded">
            {title.strategy}
          </span>
        </div>
        <p className="text-lg font-medium text-gray-100 group-hover:text-white transition-colors">
          {title.text}
        </p>
      </div>
      <button
        onClick={copyToClipboard}
        className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
          copied 
            ? 'bg-green-600/20 text-green-400 border border-green-500/50' 
            : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
        }`}
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            <span className="text-sm">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span className="text-sm">Copy</span>
          </>
        )}
      </button>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="p-6 rounded-2xl bg-[#1e1e1e] border border-white/5 hover:border-red-500/30 transition-colors">
    <div className="mb-4 text-red-500">{icon}</div>
    <h3 className="text-lg font-bold mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState<AppState>(AppState.IDLE);
  const [results, setResults] = useState<GeneratedTitle[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setStatus(AppState.LOADING);
    setError(null);

    try {
      const data = await generateShortsTitles(topic);
      setResults(data.titles);
      setStatus(AppState.SUCCESS);
      
      // Small delay to ensure DOM is updated before scrolling
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      console.error('Generation error:', err);
      const errMsg = err.message || '';
      
      if (errMsg.includes('429')) {
        setError('Rate limit reached for the free tier. Please wait a minute and try again.');
      } else if (errMsg.includes('API key')) {
        setError('The service is currently unavailable. Please check your connection.');
      } else {
        setError('Failed to generate titles. This might be due to safety filters or high demand. Try a different topic.');
      }
      setStatus(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen selection:bg-red-500/30">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Stop guessing your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
              Shorts titles.
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Generate viral, high-CTR titles designed specifically for the YouTube Shorts algorithm. Built for creators who mean business.
          </p>
        </div>

        {/* Input Card */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="bg-[#1e1e1e] border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-3xl rounded-full -mr-16 -mt-16" />
            
            <div className="flex flex-col gap-6 relative z-10">
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
                  Video Topic or Describe Video
                </label>
                <input
                  type="text"
                  placeholder="e.g. 'morning routine for productive students' or 'crazy tech hack'"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                  className="w-full bg-[#0f0f0f] border border-white/10 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-2xl px-5 py-4 text-lg text-white outline-none transition-all placeholder:text-gray-600"
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={status === AppState.LOADING || !topic.trim()}
                className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold text-lg transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-3"
              >
                {status === AppState.LOADING ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generating Viral Hooks...</span>
                  </div>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Viral Titles
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Error State */}
        {status === AppState.ERROR && (
          <div className="max-w-3xl mx-auto mb-10 p-5 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-4 animate-in fade-in duration-300">
            <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
            <div>
              <p className="text-red-400 font-bold mb-1">Title Generation Failed</p>
              <p className="text-red-400/80 text-sm leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {/* Results Section */}
        {results.length > 0 && (
          <div id="results" className="max-w-3xl mx-auto mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700 scroll-mt-28">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Youtube className="text-red-500" />
                Suggested Titles for "{topic}"
              </h3>
              <span className="text-xs text-gray-500">Pick your favorite</span>
            </div>
            <div className="space-y-3">
              {results.map((title, idx) => (
                <TitleCard key={idx} title={title} />
              ))}
            </div>
          </div>
        )}

        {/* Why this tool makes money / Features */}
        <div id="why-it-works" className="mb-24 scroll-mt-32">
          <h2 className="text-3xl font-extrabold mb-12 text-center">Built for Professional Creators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<TrendingUp className="w-8 h-8" />}
              title="Higher CPM Potential"
              description="Target high-intent creator niches by using psychology-backed keywords that advertisers love."
            />
            <FeatureCard 
              icon={<Repeat className="w-8 h-8" />}
              title="Repeat Traffic"
              description="Optimized titles lead to better retention and recurring viewers, signalling the algorithm to keep pushing your content."
            />
            <FeatureCard 
              icon={<DollarSign className="w-8 h-8" />}
              title="Maximized Reach"
              description="Curiosity gaps and hooks are the bread and butter of viral Shorts. Our AI understands the nuances of the 'Swipe-Away' metric."
            />
          </div>
        </div>

        {/* SEO Content Section */}
        <div id="seo-content" className="max-w-4xl mx-auto prose prose-invert bg-[#1e1e1e]/50 border border-white/5 rounded-3xl p-8 md:p-12 scroll-mt-32">
          <h2 className="text-3xl font-bold mb-8 text-white">Mastering the YouTube Shorts Algorithm in 2025</h2>
          
          <div className="space-y-8 text-gray-400 leading-relaxed">
            <section>
              <h3 className="text-xl font-bold text-white mb-4">Why Titles Matter More for Shorts</h3>
              <p>
                Unlike long-form video where thumbnails do the heavy lifting, Shorts titles are often the only textual context viewers get when your video pops up on their Home page or via notifications. In the "Shorts Feed," the title appears at the bottom-left, creating a split-second opportunity to confirm the viewer's interest.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-white mb-4">The "Psychology of the Scroll"</h3>
              <p>
                To go viral on Shorts, you need to minimize the "Swiped-Away" percentage. A title that creates a **Curiosity Gap** (e.g., "I can't believe this worked...") forces the brain to stay and find the answer. Our generator uses "curiosity clusters" to identify the most effective hooks for your specific niche.
              </p>
            </section>

            <section className="bg-[#0f0f0f] p-6 rounded-2xl border border-white/10 shadow-inner">
              <h3 className="text-lg font-bold text-red-500 mb-4">3 Tips for Better Shorts Conversion:</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-white">Keep it under 40 characters:</strong> Long titles get cut off on many devices. Punchy is always better.</li>
                <li><strong className="text-white">Use Emojis strategically:</strong> Emojis aren't just for fun; they draw the eye toward the text in a sea of moving images.</li>
                <li><strong className="text-white">The Loop Factor:</strong> Mention something at the very end of the title that encourages the viewer to watch the loop (e.g., "Watch the beginning again...").</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-white mb-4">Monetization in Creator Niches</h3>
              <p>
                Professional creators search daily for tools like this because **time is money**. By focusing on keywords that resonate with tech, finance, and productivity niches, you can significantly increase your RPM (Revenue per Mille) even on short-form content.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#0f0f0f] text-center">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
            <Youtube className="w-5 h-5" />
            <span className="font-bold tracking-tight">ShortsFlow</span>
          </div>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ShortsFlow. Not affiliated with YouTube or Google.
          </p>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useCallback } from 'react';
import { 
  Smartphone, 
  Globe, 
  Server, 
  Layers,
  Download,
  BookOpen,
  Rocket,
  Moon,
  Sun,
  Check,
  Info
} from 'lucide-react';
import { AppType, Platform, Requirement } from './types';
import { getRecommendations } from './data/recommendations';
import { RecommendationCard } from './components/RecommendationCard';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedType, setSelectedType] = useState<AppType | null>(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [requirements, setRequirements] = useState<Requirement[]>([
    { 
      id: 'auth', 
      label: 'Authentication (Login/Signup)',
      description: 'Secure user authentication and authorization system',
      selected: false 
    },
    { 
      id: 'chat', 
      label: 'Real-Time Chat',
      description: 'Live messaging and real-time updates',
      selected: false 
    },
    { 
      id: 'payments', 
      label: 'Payments',
      description: 'Secure payment processing and transactions',
      selected: false 
    },
    { 
      id: 'ai', 
      label: 'AI/ML Features',
      description: 'Artificial Intelligence and Machine Learning capabilities',
      selected: false 
    },
    { 
      id: 'database', 
      label: 'Database (User Data & Content Storage)',
      description: 'Robust data storage and management system',
      selected: false 
    },
  ]);

  const appTypes = [
    { id: 'mobile' as AppType, icon: Smartphone, label: 'Mobile App' },
    { id: 'web' as AppType, icon: Globe, label: 'Web App' },
    { id: 'backend' as AppType, icon: Server, label: 'Backend/API' },
    { id: 'fullstack' as AppType, icon: Layers, label: 'Full-Stack App' },
  ];

  const platforms = {
    mobile: [
      { id: 'ios' as Platform, label: 'iOS' },
      { id: 'android' as Platform, label: 'Android' },
      { id: 'both' as Platform, label: 'Both' },
    ],
    web: [
      { id: 'react' as Platform, label: 'React.js' },
      { id: 'vue' as Platform, label: 'Vue.js' },
      { id: 'angular' as Platform, label: 'Angular' },
      { id: 'nextjs' as Platform, label: 'Next.js' },
    ],
    backend: [
      { id: 'nodejs' as Platform, label: 'Node.js' },
      { id: 'django' as Platform, label: 'Django' },
      { id: 'firebase' as Platform, label: 'Firebase' },
      { id: 'spring' as Platform, label: 'Spring Boot' },
    ],
  };

  const toggleRequirement = useCallback((id: string) => {
    setRequirements(prev => prev.map(req => 
      req.id === id ? { ...req, selected: !req.selected } : req
    ));
  }, []);

  const togglePlatform = useCallback((platform: Platform) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  }, []);

  const getRecommendationsData = useCallback(() => {
    if (!selectedType || selectedPlatforms.length === 0) return null;
    
    const selectedRequirements = requirements
      .filter(req => req.selected)
      .map(req => req.id);

    return getRecommendations(selectedType, selectedPlatforms, selectedRequirements);
  }, [selectedType, selectedPlatforms, requirements]);

  const recommendations = getRecommendationsData();

  const handleDownloadReport = useCallback(() => {
    if (!recommendations) return;

    const report = {
      appType: selectedType,
      platforms: selectedPlatforms,
      requirements: requirements.filter(req => req.selected),
      recommendations
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stack-recommendations.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [recommendations, selectedType, selectedPlatforms, requirements]);

  const handleLearnMore = useCallback(() => {
    window.open('https://github.com/topics/awesome-lists', '_blank');
  }, []);

  const handleStartBuilding = useCallback(() => {
    if (!recommendations) return;

    const tools = recommendations.frontend?.concat(
      recommendations.backend || [],
      recommendations.database || [],
      recommendations.tools || []
    );

    const searchQuery = encodeURIComponent(`${tools?.join(' ')} tutorial`);
    window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
  }, [recommendations]);

  return (
    <div className={`min-h-screen bg-[#0A0B2E] text-white`}>
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header with Stack Genie branding */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            {/* Stack Genie Logo */}
            <div className="text-[#FF0F3F] w-10 h-10">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                xmlnsXlink="http://www.w3.org/1999/xlink" 
                viewBox="0 0 375 375" 
                fill="currentColor"
                className="w-full h-full"
              >
                <defs>
                  <clipPath id="stackGenieLogo">
                    <path d="M37.5 67.5h300v239.5h-300z" />
                  </clipPath>
                </defs>
                <g clipPath="url(#stackGenieLogo)">
                  <path d="M212.109375 67.71875L216.015625 68.890625L328.515625 101.3125L337.5 104.046875L337.5 123.1875L329.6875 126.3125L224.609375 167.71875L222.265625 168.5L152.734375 168.5L150.78125 167.71875L84.375 142.71875L83.984375 142.71875C72.96875 138.3125 62.5 145.5 62.5 157.171875L62.5 158.34375C62.5 165.546875 66.140625 171.015625 73.046875 174.359375C73.328125 174.5 73.53125 174.625 73.828125 174.75L187.5 217.71875L281.640625 181.78125C308.125 171.1875 337.5 191.34375 337.5 219.671875L337.5 220.84375C337.5 238.34375 326.34375 253.234375 311.328125 259.90625L310.9375 259.90625L310.546875 260.296875L191.796875 305.21875L187.5 306.78125L183.203125 305.21875L104.296875 275.140625L104.6875 274.359375L37.5 249.75L37.5 222.40625L113.28125 251.703125L113.28125 252.09375L113.671875 252.09375L187.5 280.21875L301.171875 237.25L301.953125 236.859375C308.859375 233.515625 312.5 228.046875 312.5 220.84375L312.5 219.671875C312.5 208 302.03125 200.8125 291.015625 205.21875L290.625 205.21875L191.796875 242.71875L187.5 244.28125L183.203125 242.71875L64.453125 197.796875L64.0625 197.40625L63.671875 197.40625C48.65625 190.734375 37.5 175.84375 37.5 158.34375L37.5 157.171875C37.5 137.484375 51.96875 122.703125 69.53125 118.5L69.53125 118.109375L73.4375 116.9375L208.203125 69.28125ZM212.5 94.28125L116.40625 127.875L157.421875 143.5L157.8125 143.5L187.5 123.578125L217.1875 143.5L287.890625 115.765625Z" />
                </g>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Stack Genie
              </h1>
              <p className="mt-1 text-gray-400 text-sm">
                Your intelligent tech stack advisor
              </p>
            </div>
          </div>
        </div>

        {/* Main content with updated styling */}
        <div className="space-y-8">
          {/* Step 1: App Type */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h2 className="text-lg font-medium text-white mb-4">App Type</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {appTypes.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => {
                    setSelectedType(id);
                    setSelectedPlatforms([]);
                  }}
                  className={`
                    p-4 rounded-lg border transition-all text-left
                    ${selectedType === id 
                      ? 'border-[#FF0F3F] bg-[#FF0F3F]/10' 
                      : 'border-white/10 hover:border-[#FF0F3F]/50'
                    }
                  `}
                  aria-pressed={selectedType === id}
                >
                  <Icon className={`w-6 h-6 mb-2 ${selectedType === id ? 'text-[#FF0F3F]' : 'text-gray-400'}`} />
                  <div className="text-sm font-medium text-white">{label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Platform Selection */}
          {selectedType && (
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <h2 className="text-lg font-medium text-white mb-4">Platform</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(selectedType === 'fullstack' 
                  ? [...platforms.web, ...platforms.backend]
                  : platforms[selectedType === 'mobile' ? 'mobile' : selectedType === 'web' ? 'web' : 'backend']
                ).map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => togglePlatform(id)}
                    className={`
                      p-3 rounded-lg border transition-all relative
                      ${selectedPlatforms.includes(id)
                        ? 'border-[#FF0F3F] bg-[#FF0F3F]/10'
                        : 'border-white/10 hover:border-[#FF0F3F]/50'
                      }
                    `}
                    aria-pressed={selectedPlatforms.includes(id)}
                  >
                    <span className="text-sm font-medium text-white">{label}</span>
                    {selectedPlatforms.includes(id) && (
                      <Check className="absolute top-2 right-2 text-[#FF0F3F] w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Requirements */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h2 className="text-lg font-medium text-white mb-4">Requirements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {requirements.map(({ id, label, description, selected }) => (
                <button
                  key={id}
                  onClick={() => toggleRequirement(id)}
                  className={`
                    p-4 rounded-lg border transition-all text-left relative
                    ${selected
                      ? 'border-[#FF0F3F] bg-[#FF0F3F]/10'
                      : 'border-white/10 hover:border-[#FF0F3F]/50'
                    }
                  `}
                  aria-pressed={selected}
                >
                  <div className="pr-8">
                    <div className="text-sm font-medium text-white">{label}</div>
                    <div className="mt-1 text-xs text-gray-400">{description}</div>
                  </div>
                  {selected && (
                    <Check className="absolute top-4 right-4 text-[#FF0F3F] w-4 h-4" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          {recommendations && (
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <h2 className="text-lg font-medium text-white mb-4">Recommended Stack</h2>
              <RecommendationCard 
                recommendations={recommendations}
                darkMode={true}
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-end pt-4">
            <button 
              onClick={handleDownloadReport}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-lg transition-colors text-sm font-medium
                ${recommendations
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-white/5 text-gray-500 cursor-not-allowed'
                }
              `}
              disabled={!recommendations}
            >
              <Download className="w-4 h-4" />
              Download Report
            </button>
            <button 
              onClick={handleLearnMore}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors text-sm font-medium"
            >
              <BookOpen className="w-4 h-4" />
              Learn More
            </button>
            <button 
              onClick={handleStartBuilding}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-lg transition-colors text-sm font-medium
                ${recommendations
                  ? 'bg-[#FF0F3F] text-white hover:bg-[#FF0F3F]/90'
                  : 'bg-white/5 text-gray-500 cursor-not-allowed'
                }
              `}
              disabled={!recommendations}
            >
              <Rocket className="w-4 h-4" />
              Start Building
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
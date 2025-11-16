import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Palette, 
  Globe, 
  Download,
  Database,
  Smartphone,
  Monitor,
  Sun,
  Moon,
  Zap,
  Eye,
  Check,
  Trash2
} from 'lucide-react';
import { motion } from 'motion/react';

interface Settings {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  dataSaver: boolean;
  autoDownloadUpdates: boolean;
  cacheSize: number;
  showAnimations: boolean;
}

export default function Settings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<Settings>({
    theme: 'light',
    language: 'en',
    dataSaver: false,
    autoDownloadUpdates: true,
    cacheSize: 0,
    showAnimations: true
  });

  useEffect(() => {
    loadSettings();
    calculateCacheSize();
  }, []);

  const loadSettings = () => {
    const saved = localStorage.getItem('appSettings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  };

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    localStorage.setItem('appSettings', JSON.stringify(updated));

    // Apply theme immediately
    if (key === 'theme') {
      applyTheme(value as string);
    }
  };

  const applyTheme = (theme: string) => {
    // This would normally apply the theme to the document
    // For now, we'll just store the preference
    console.log(`Theme changed to: ${theme}`);
  };

  const calculateCacheSize = () => {
    // Simulate cache size calculation
    let totalSize = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        totalSize += localStorage[key].length + key.length;
      }
    }
    // Convert to KB
    const sizeInKB = totalSize / 1024;
    setSettings(prev => ({ ...prev, cacheSize: parseFloat(sizeInKB.toFixed(2)) }));
  };

  const clearCache = () => {
    if (window.confirm('Are you sure you want to clear the cache? This will remove all stored data except your login information.')) {
      const keysToKeep = ['userProfile', 'authToken', 'appSettings'];
      const keysToRemove: string[] = [];
      
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key) && !keysToKeep.includes(key)) {
          keysToRemove.push(key);
        }
      }

      keysToRemove.forEach(key => localStorage.removeItem(key));
      calculateCacheSize();
      alert('Cache cleared successfully!');
    }
  };

  const themes = [
    {
      id: 'light',
      label: 'Light',
      icon: Sun,
      description: 'Bright and clean interface',
      preview: 'bg-white border-gray-200'
    },
    {
      id: 'dark',
      label: 'Dark',
      icon: Moon,
      description: 'Easy on the eyes at night',
      preview: 'bg-gray-900 border-gray-700'
    },
    {
      id: 'auto',
      label: 'Auto',
      icon: Zap,
      description: 'Matches system settings',
      preview: 'bg-gradient-to-br from-white to-gray-900 border-gray-400'
    }
  ];

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'fr', name: 'French', nativeName: 'Français' },
    { code: 'de', name: 'German', nativeName: 'Deutsch' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano' }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20">
      {/* Header */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1>Settings</h1>
            <p className="text-sm text-gray-500">Customize your app experience</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto p-4 space-y-6">
        {/* Theme Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="mb-1">Appearance</h2>
              <p className="text-sm text-gray-500">Choose your preferred theme</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {themes.map((theme) => {
              const Icon = theme.icon;
              return (
                <button
                  key={theme.id}
                  onClick={() => updateSetting('theme', theme.id as any)}
                  className={`relative p-4 rounded-2xl border-2 transition-all ${
                    settings.theme === theme.id
                      ? 'border-[#00A884] bg-[#00A884]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {settings.theme === theme.id && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-[#00A884] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className={`w-full h-16 rounded-xl mb-3 border-2 ${theme.preview}`} />
                  <div className="flex items-center gap-2 mb-1 justify-center">
                    <Icon className="w-4 h-4" />
                    <p className="text-sm">{theme.label}</p>
                  </div>
                  <p className="text-xs text-gray-500">{theme.description}</p>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Language */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="mb-1">Language</h2>
              <p className="text-sm text-gray-500">Select your preferred language</p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => updateSetting('language', lang.code)}
                className={`p-4 rounded-xl border-2 transition-all text-left ${
                  settings.language === lang.code
                    ? 'border-[#00A884] bg-[#00A884]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm">{lang.name}</p>
                  {settings.language === lang.code && (
                    <Check className="w-4 h-4 text-[#00A884]" />
                  )}
                </div>
                <p className="text-xs text-gray-500">{lang.nativeName}</p>
              </button>
            ))}
          </div>
        </motion.div>

        {/* App Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="mb-1">App Controls</h2>
              <p className="text-sm text-gray-500">Manage app behavior and performance</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Animations */}
            <div className="flex items-center justify-between py-2">
              <div className="flex items-start gap-3">
                <Eye className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-[#1A1A1A] mb-1">Show Animations</p>
                  <p className="text-sm text-gray-500">Enable smooth transitions and effects</p>
                </div>
              </div>
              <button
                onClick={() => updateSetting('showAnimations', !settings.showAnimations)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.showAnimations ? 'bg-[#00A884]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.showAnimations ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Data Saver */}
            <div className="flex items-center justify-between py-2">
              <div className="flex items-start gap-3">
                <Database className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-[#1A1A1A] mb-1">Data Saver Mode</p>
                  <p className="text-sm text-gray-500">Reduce data usage by limiting image quality</p>
                </div>
              </div>
              <button
                onClick={() => updateSetting('dataSaver', !settings.dataSaver)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.dataSaver ? 'bg-[#00A884]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.dataSaver ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Auto Updates */}
            <div className="flex items-center justify-between py-2">
              <div className="flex items-start gap-3">
                <Download className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-[#1A1A1A] mb-1">Auto-Download Updates</p>
                  <p className="text-sm text-gray-500">Automatically download app updates</p>
                </div>
              </div>
              <button
                onClick={() => updateSetting('autoDownloadUpdates', !settings.autoDownloadUpdates)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.autoDownloadUpdates ? 'bg-[#00A884]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.autoDownloadUpdates ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Storage & Cache */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="mb-1">Storage & Cache</h2>
              <p className="text-sm text-gray-500">Manage app storage and cached data</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Cache Size */}
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Cache Size</p>
                <p className="text-lg text-[#1A1A1A]">{settings.cacheSize} KB</p>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#00A884] to-[#00A884]/70 rounded-full"
                  style={{ width: `${Math.min((settings.cacheSize / 1000) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Clear Cache Button */}
            <button
              onClick={clearCache}
              className="w-full py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
            >
              <Trash2 className="w-5 h-5" />
              Clear Cache
            </button>

            <p className="text-xs text-gray-500 text-center">
              Clearing cache will remove temporary files and may improve app performance
            </p>
          </div>
        </motion.div>

        {/* Device Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <Monitor className="w-5 h-5 text-gray-600" />
            <h3 className="text-gray-800">Device Information</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Platform:</span>
              <span className="text-gray-800">{navigator.platform}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Browser:</span>
              <span className="text-gray-800">{navigator.userAgent.split(' ').pop()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Screen:</span>
              <span className="text-gray-800">{window.screen.width} × {window.screen.height}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">App Version:</span>
              <span className="text-gray-800">1.0.0</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
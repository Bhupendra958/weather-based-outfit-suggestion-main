import { useEffect, useState } from 'react';
import { fetchWeather } from './api/weatherApi';
import { saveUserLocation } from './api/authApi';
import WeatherDisplay from './components/WeatherDisplay';
import OutfitCard from './components/OutfitCard';
import LocationPrompt from './components/LocationPrompt';
import ForecastCarousel from './components/ForecastCarousel';
import OccasionSelector from './components/OccasionSelector';
import Hero from './components/Hero';
import PublicSubmission from './pages/PublicSubmission';
import FAQ from './pages/FAQ';
import About from './pages/About';
import Blog from './pages/Blog';
import Feedback from './pages/Feedback';
import SettingsModal from './components/SettingsModal';
import DarkModeToggle from './components/DarkModeToggle';
import OutfitGallery from './pages/OutfitGallery';
import VirtualWardrobe from './pages/VirtualWardrobe';
import BlogPost from './pages/BlogPost';
import AccountPage from './pages/AccountPage';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [locationMode, setLocationMode] = useState('prompt');
  const [view, setView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState(null);
  const [unit, setUnit] = useState('C');
  const [gender, setGender] = useState('female');
  const [pendingUnit, setPendingUnit] = useState('C');
  const [pendingGender, setPendingGender] = useState('female');
  const [showSettings, setShowSettings] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedReportDay, setSelectedReportDay] = useState(null);
  const [weatherAlert, setWeatherAlert] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (!storedUser) {
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setCurrentUser(parsedUser);
    } catch {
      localStorage.removeItem('currentUser');
    }
  }, []);

  useEffect(() => {
    if (!currentUser?.location?.latitude || !currentUser?.location?.longitude) {
      return;
    }

    if (data || loading || locationMode === 'dashboard') {
      return;
    }

    loadWeather({
      lat: currentUser.location.latitude,
      lon: currentUser.location.longitude,
    });
  }, [currentUser]);

  useEffect(() => {
    const activeWeather = selectedReportDay || data?.weather;

    if (!activeWeather) {
      setWeatherAlert(null);
      return;
    }

    if (['Rain', 'Drizzle', 'Thunderstorm'].includes(activeWeather.condition)) {
      setWeatherAlert({
        title: 'Rain Alert!',
        message: "It's raining outside. Don't forget your umbrella.",
        color: 'bg-blue-600/90',
      });
    } else if (activeWeather.aqi && activeWeather.aqi >= 4) {
      setWeatherAlert({
        title: 'Poor Air Quality!',
        message: 'Pollution is high. Please wear a mask.',
        color: 'bg-red-600/90',
      });
    } else {
      setWeatherAlert(null);
      return;
    }

    const timer = setTimeout(() => setWeatherAlert(null), 5000);
    return () => clearTimeout(timer);
  }, [data, selectedReportDay]);

  const openSettings = () => {
    setPendingUnit(unit);
    setPendingGender(gender);
    setShowSettings(true);
  };

  const saveSettings = () => {
    setUnit(pendingUnit);
    setGender(pendingGender);
    setShowSettings(false);

    if (data?.location) {
      loadWeather({
        lat: data.location.lat,
        lon: data.location.lon,
        city: data.location.city,
      }, pendingGender);
    }
  };

  const loadWeather = (params, requestedGender = gender) => {
    setLoading(true);
    setError(null);

    fetchWeather(params.lat, params.lon, params.city, requestedGender)
      .then((result) => {
        setData(result);
        setLocationMode('dashboard');
        setSelectedOccasion(null);
        setSelectedReportDay(null);
      })
      .catch((requestError) => {
        setError(typeof requestError === 'string' ? requestError : 'Failed to load weather.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const persistLocationForUser = async (latitude, longitude) => {
    if (!currentUser?.token) {
      return;
    }

    try {
      const response = await saveUserLocation(latitude, longitude);
      const updatedUser = {
        ...currentUser,
        location: response.location,
      };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
    } catch (saveError) {
      console.error(saveError);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported in this browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        await persistLocationForUser(latitude, longitude);
        loadWeather({ lat: latitude, lon: longitude });
      },
      () => {
        setError('Location access denied. Please search for a city instead.');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  const handleSearchCity = (city) => {
    loadWeather({ city });
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setView('home');

    if (user.location?.latitude && user.location?.longitude) {
      loadWeather({
        lat: user.location.latitude,
        lon: user.location.longitude,
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setView('home');
  };

  const handleNavClick = (navItem) => {
    setMobileMenuOpen(false);

    if (navItem === 'home') {
      setView('home');
      return;
    }

    setView(navItem);
  };

  const resetToPrompt = () => {
    setData(null);
    setLocationMode('prompt');
    setSelectedOccasion(null);
    setSelectedReportDay(null);
    setError(null);
    setView('home');
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'wardrobe', label: 'My Wardrobe' },
    { id: 'account', label: currentUser ? 'Account' : 'Login' },
    { id: 'blog', label: 'Blog' },
    { id: 'faq', label: 'FAQ' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'about', label: 'About' },
  ];

  const renderHome = () => {
    if (loading) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center">
          <div className="mb-4 h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-white" />
          <p className="animate-pulse text-xl font-light">Consulting the clouds...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
          <div className="rounded-2xl border border-red-500/30 bg-red-500/20 p-6 backdrop-blur-md">
            <p className="mb-4 text-lg">Warning: {error}</p>
            <button
              onClick={resetToPrompt}
              className="rounded-full bg-white px-6 py-2 font-bold text-red-600 transition hover:scale-105"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    if (locationMode === 'prompt' || !data) {
      return (
        <Hero>
          <LocationPrompt onUseCurrent={handleUseCurrentLocation} onSearchCity={handleSearchCity} />
        </Hero>
      );
    }

    const filteredSuggestions = selectedOccasion
      ? data.suggestions.filter((outfit) => outfit.category && outfit.category.toLowerCase() === selectedOccasion.toLowerCase())
      : data.suggestions;

    return (
      <div className="container mx-auto max-w-5xl px-4 pb-12 fade-in-up">
        <div className="flex flex-wrap justify-end gap-3 py-4">
          <button
            onClick={handleUseCurrentLocation}
            className="rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur-sm transition hover:bg-white/20"
          >
            Use Current Location
          </button>
          <button
            onClick={() => setView('submit')}
            className="rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur-sm transition hover:bg-white/20"
          >
            Add Outfit
          </button>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <WeatherDisplay
            weather={selectedReportDay || data.weather}
            location={data.location}
            onChangeLocation={resetToPrompt}
            isLightText
            unit={unit}
          />
          <div className="flex h-full flex-col justify-between gap-4">
            <ForecastCarousel forecast={data.forecast} unit={unit} onDayClick={setSelectedReportDay} />
            <div className="flex justify-end pr-2">
              <button
                onClick={openSettings}
                className="rounded-full border border-[var(--border-color)] bg-[var(--card-bg)] p-3 text-[var(--text-primary)] shadow-lg transition hover:bg-[var(--card-hover)]"
                title="Settings"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h3m-7.5 6h12m-9 6h6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <OccasionSelector selected={selectedOccasion} onSelect={setSelectedOccasion} />
          <h2 className="mb-2 text-2xl font-bold">My Outfit Picks</h2>
          <p className="mb-6 opacity-80">Perfect for the {data.weather.season} season.</p>

          {filteredSuggestions.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSuggestions.map((outfit, index) => (
                <OutfitCard key={outfit._id} outfit={outfit} delay={index * 100} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/10 p-8 text-center backdrop-blur-md">
              <p className="mb-4 text-xl">
                {selectedOccasion
                  ? `No ${selectedOccasion} outfits found for this weather.`
                  : 'No specific outfits found for these conditions yet.'}
              </p>
              <button
                onClick={() => setView('submit')}
                className="rounded-full bg-white px-6 py-2 font-bold text-indigo-600 transition hover:scale-105"
              >
                Add one
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderView = () => {
    if (view === 'home') return renderHome();
    if (view === 'gallery') return <OutfitGallery />;
    if (view === 'wardrobe') return <VirtualWardrobe onNavigate={setView} />;
    if (view === 'account') return <AccountPage currentUser={currentUser} onAuthSuccess={handleAuthSuccess} onLogout={handleLogout} />;
    if (view === 'submit') {
      return (
        <div className="container mx-auto px-4 py-8">
          <button onClick={() => setView('home')} className="mb-6 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md transition hover:bg-white/20">
            Back
          </button>
          <PublicSubmission />
        </div>
      );
    }
    if (view === 'blog-post') return <BlogPost id={selectedBlogPost} onBack={() => setView('blog')} />;
    if (view === 'blog') {
      return (
        <div className="container mx-auto px-4 py-8">
          <button onClick={() => setView('home')} className="mb-6 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md transition hover:bg-white/20">
            Back
          </button>
          <Blog onPostClick={(id) => { setSelectedBlogPost(id); setView('blog-post'); }} />
        </div>
      );
    }
    if (view === 'about') {
      return (
        <div className="container mx-auto px-4 py-8">
          <button onClick={() => setView('home')} className="mb-6 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md transition hover:bg-white/20">
            Back
          </button>
          <About />
        </div>
      );
    }
    if (view === 'faq') {
      return (
        <div className="container mx-auto px-4 py-8">
          <button onClick={() => setView('home')} className="mb-6 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md transition hover:bg-white/20">
            Back
          </button>
          <FAQ />
        </div>
      );
    }
    if (view === 'feedback') {
      return (
        <div className="container mx-auto px-4 py-8">
          <button onClick={() => setView('home')} className="mb-6 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md transition hover:bg-white/20">
            Back
          </button>
          <Feedback />
        </div>
      );
    }

    return renderHome();
  };

  return (
    <div className="min-h-screen transition-all duration-500" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {weatherAlert ? (
        <div className={`fixed right-4 top-24 z-[100] max-w-sm rounded-2xl border border-white/20 px-6 py-4 text-white shadow-2xl backdrop-blur-md ${weatherAlert.color}`}>
          <h4 className="mb-1 text-lg font-bold uppercase tracking-wider">{weatherAlert.title}</h4>
          <p className="text-sm font-medium opacity-90">{weatherAlert.message}</p>
        </div>
      ) : null}

      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/20 backdrop-blur-2xl transition-all duration-500">
        <div className="container mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <div
            className="flex cursor-pointer items-center gap-3 text-xl font-black uppercase tracking-[0.15em] text-white drop-shadow-lg transition-transform hover:scale-105 lg:text-2xl"
            onClick={() => handleNavClick('home')}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <span className="text-sm">W</span>
            </div>
            <span className="hidden sm:inline">WearToWeather</span>
            <span className="sm:hidden">W2W</span>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.slice(0, 4).map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                  view === item.id ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="relative group">
              <button className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                ['blog', 'faq', 'feedback', 'about'].includes(view) ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}>
                <span>More</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25 12 15.75 4.5 8.25" />
                </svg>
              </button>
              <div className="invisible absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
                {navItems.slice(4).map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                      view === item.id ? 'bg-indigo-500 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
                    } ${index !== 0 ? 'border-t border-white/5' : ''}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-3 lg:gap-4">
            <DarkModeToggle />
            {currentUser ? (
              <button
                onClick={() => handleNavClick('account')}
                className="hidden rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/70 transition-all hover:bg-white/5 hover:text-white lg:block"
              >
                {currentUser.name}
              </button>
            ) : null}
            <button
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="rounded-xl p-2 text-white transition-all hover:bg-white/10 lg:hidden"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-white/10 bg-slate-900/98 backdrop-blur-xl lg:hidden">
            <div className="container mx-auto space-y-1 px-6 py-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition-all ${
                    view === item.id ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {currentUser ? (
                <button
                  onClick={handleLogout}
                  className="w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-rose-300 transition-all hover:bg-white/5 hover:text-white"
                >
                  Log Out
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </header>

      <div className="h-20" />

      <main className="fade-in-up">{renderView()}</main>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        pendingUnit={pendingUnit}
        setPendingUnit={setPendingUnit}
        pendingGender={pendingGender}
        setPendingGender={setPendingGender}
        onSave={saveSettings}
      />
    </div>
  );
}

export default App;

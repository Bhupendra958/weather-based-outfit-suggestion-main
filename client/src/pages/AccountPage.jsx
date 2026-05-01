import { useState } from 'react';
import { loginUser, registerUser } from '../api/authApi';
import panel1 from '../assets/hero_panels/panel_1.png';
import panel2 from '../assets/hero_panels/panel_2.png';
import panel4 from '../assets/hero_panels/panel_4.png';

const initialRegisterState = {
  name: '',
  email: '',
  password: '',
};

const initialLoginState = {
  email: '',
  password: '',
};

function AccountPage({ currentUser, onAuthSuccess, onLogout }) {
  const [mode, setMode] = useState('login');
  const [loginForm, setLoginForm] = useState(initialLoginState);
  const [registerForm, setRegisterForm] = useState(initialRegisterState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setMessage('');
  };

  const backgroundImage = mode === 'login' ? panel2 : panel4;
  const spotlightImage = mode === 'login' ? panel1 : panel2;

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const user = await loginUser(loginForm);
      localStorage.setItem('currentUser', JSON.stringify(user));
      onAuthSuccess(user);
      setLoginForm(initialLoginState);
      setMessage('You are signed in.');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const user = await registerUser(registerForm);
      localStorage.setItem('currentUser', JSON.stringify(user));
      onAuthSuccess(user);
      setRegisterForm(initialRegisterState);
      setMessage('Account created successfully.');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  };

  if (currentUser) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-10">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 p-8 backdrop-blur-xl"
          style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.88), rgba(30,41,59,0.84))' }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20 animate-ambient-pan"
            style={{ backgroundImage: `url(${panel4})` }}
          />
          <div className="absolute -right-8 top-10 h-40 w-40 rounded-full bg-cyan-300/10 blur-3xl animate-soft-float" />
          <div className="relative z-10">
          <h1 className="mb-2 text-3xl font-bold">Your Account</h1>
          <p className="mb-6 opacity-75">Signed in as {currentUser.name}.</p>

          <div className="grid gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] opacity-60">Name</p>
              <p className="mt-2 text-lg font-semibold">{currentUser.name}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] opacity-60">Email</p>
              <p className="mt-2 text-lg font-semibold">{currentUser.email}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] opacity-60">Saved Location</p>
              <p className="mt-2 text-lg font-semibold">
                {currentUser.location?.latitude && currentUser.location?.longitude
                  ? `${currentUser.location.latitude.toFixed(4)}, ${currentUser.location.longitude.toFixed(4)}`
                  : 'No saved location yet'}
              </p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="mt-6 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:scale-[1.02]"
          >
            Log Out
          </button>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div
          className="relative overflow-hidden rounded-[2rem] border border-white/10 p-8 shadow-2xl backdrop-blur-xl animate-rise-in"
          style={{ background: 'linear-gradient(145deg, rgba(15,23,42,0.9), rgba(30,41,59,0.82))' }}
        >
          <div
            className="absolute inset-0 scale-105 bg-cover bg-center opacity-18 animate-ambient-pan"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(8,15,37,0.92),rgba(15,23,42,0.72),rgba(34,211,238,0.08))]" />
          <div className="absolute -left-10 top-16 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl animate-soft-float" />
          <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl animate-soft-float-delayed" />
          <div className="relative z-10">
            <p className="animate-fade-in-up text-xs uppercase tracking-[0.25em] text-cyan-300">Account</p>
            <h1 className="mt-3 animate-fade-in-up text-4xl font-bold md:text-5xl">
              {mode === 'login' ? 'Step back into your style flow.' : 'Build your weather-ready profile.'}
            </h1>
            <p className="mt-4 max-w-xl animate-fade-in-up-delayed text-base leading-7 opacity-80">
              {mode === 'login'
                ? 'Sign in to reconnect your saved location, outfit collection, and personalized weather picks.'
                : 'Create your account and keep your weather, wardrobe, and daily styling decisions synced in one place.'}
            </p>

            <div className="mt-8 flex gap-3 animate-fade-in-up-delayed">
              <button
                onClick={() => switchMode('login')}
                className={`rounded-full px-5 py-2 font-semibold transition ${
                  mode === 'login' ? 'bg-white text-slate-900 shadow-lg' : 'bg-white/10 hover:bg-white/15'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => switchMode('register')}
                className={`rounded-full px-5 py-2 font-semibold transition ${
                  mode === 'register' ? 'bg-white text-slate-900 shadow-lg' : 'bg-white/10 hover:bg-white/15'
                }`}
              >
                Register
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3 animate-fade-in-up-slow">
              {[
                { label: 'Saved location', value: '1 tap' },
                { label: 'Weather sync', value: 'Live' },
                { label: 'Outfit flow', value: 'Smooth' },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur-md">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">{item.label}</p>
                  <p className="mt-2 text-lg font-bold text-white">{item.value}</p>
                </div>
              ))}
            </div>

            {message ? <p className="mt-5 text-sm text-emerald-300">{message}</p> : null}
            {error ? <p className="mt-5 text-sm text-rose-300">{error}</p> : null}
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-2xl backdrop-blur-xl animate-rise-in"
          style={{ animationDelay: '120ms' }}
        >
          <div
            className="absolute right-0 top-0 h-full w-[42%] bg-cover bg-center opacity-18"
            style={{ backgroundImage: `url(${spotlightImage})` }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.2),rgba(2,6,23,0.72))]" />
          <div className="relative z-10">
          {mode === 'login' ? (
            <form className="space-y-5 animate-fade-in-up" onSubmit={handleLoginSubmit}>
              <h2 className="text-2xl font-bold">Welcome back</h2>
              <p className="text-sm text-white/65">Use your account to jump straight back into personalized recommendations.</p>
              <input
                type="email"
                value={loginForm.email}
                onChange={(event) => setLoginForm((previous) => ({ ...previous, email: event.target.value }))}
                placeholder="Email"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-cyan-300"
                required
              />
              <input
                type="password"
                value={loginForm.password}
                onChange={(event) => setLoginForm((previous) => ({ ...previous, password: event.target.value }))}
                placeholder="Password"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-cyan-300"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-cyan-300 px-5 py-3 font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200 disabled:opacity-60"
              >
                {loading ? 'Signing in...' : 'Login'}
              </button>
            </form>
          ) : (
            <form className="space-y-5 animate-fade-in-up" onSubmit={handleRegisterSubmit}>
              <h2 className="text-2xl font-bold">Create account</h2>
              <p className="text-sm text-white/65">Set up your profile once and let the app remember your daily weather flow.</p>
              <input
                type="text"
                value={registerForm.name}
                onChange={(event) => setRegisterForm((previous) => ({ ...previous, name: event.target.value }))}
                placeholder="Full name"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-cyan-300"
                required
              />
              <input
                type="email"
                value={registerForm.email}
                onChange={(event) => setRegisterForm((previous) => ({ ...previous, email: event.target.value }))}
                placeholder="Email"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-cyan-300"
                required
              />
              <input
                type="password"
                value={registerForm.password}
                onChange={(event) => setRegisterForm((previous) => ({ ...previous, password: event.target.value }))}
                placeholder="Password"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-cyan-300"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-cyan-300 px-5 py-3 font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200 disabled:opacity-60"
              >
                {loading ? 'Creating account...' : 'Register'}
              </button>
            </form>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}

export default AccountPage;

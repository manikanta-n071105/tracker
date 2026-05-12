import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Coffee, Code2, BookOpen, User, Mail, Lock, 
  Eye, EyeOff, ArrowRight, Sparkles, AlertCircle 
} from 'lucide-react';

export default function AuthPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
      } else {
        await register(formData.username, formData.email, formData.password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(m => m === 'login' ? 'register' : 'login');
    setError('');
    setFormData({ username: '', email: '', password: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Animated background blobs */}
      <div className="blob-bg">
        <div className="blob w-96 h-96 bg-orange-200 top-[-10%] left-[-10%]" style={{animation:'float 6s ease-in-out infinite'}}/>
        <div className="blob w-80 h-80 bg-amber-200 bottom-[-5%] right-[-5%]" style={{animation:'float 8s ease-in-out infinite reverse'}}/>
        <div className="blob w-64 h-64 bg-yellow-200 top-[40%] left-[60%]" style={{animation:'float 7s ease-in-out infinite 1s'}}/>
        <div className="blob w-48 h-48 bg-red-100 top-[20%] right-[20%]" style={{animation:'float 5s ease-in-out infinite 2s'}}/>
      </div>

      <div className="w-full max-w-md relative z-10 animate-slide-up">
        {/* Header card */}
        <div className="clay-card-orange p-6 mb-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="clay-card p-3 inline-flex" style={{boxShadow:'4px 4px 0 rgba(0,0,0,0.12)'}}>
              <Coffee size={28} className="text-orange-500" />
            </div>
            <h1 className="text-3xl font-display text-gray-800">JavaTrack</h1>
          </div>
          <p className="text-gray-600 font-body text-sm flex items-center justify-center gap-1">
            <BookOpen size={14} /> Track your Java revision journey
          </p>
        </div>

        {/* Main auth card */}
        <div className="clay-card p-8">
          {/* Mode toggle */}
          <div className="flex bg-orange-50 rounded-xl p-1 mb-6 border-2 border-orange-100" style={{boxShadow:'inset 2px 2px 4px rgba(0,0,0,0.06)'}}>
            {['login', 'register'].map(m => (
              <button
                key={m}
                onClick={() => setMode(m) || setError('')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all duration-200 capitalize ${
                  mode === m 
                    ? 'clay-btn-primary text-white' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {m === 'login' ? '🔑 Sign In' : '✨ Sign Up'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username field (register only) */}
            {mode === 'register' && (
              <div className="animate-slide-up">
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Username</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    name="username"
                    type="text"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="your_username"
                    required
                    className="clay-input w-full pl-10"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="clay-input w-full pl-10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={mode === 'register' ? 'Min. 6 characters' : '••••••••'}
                  required
                  className="clay-input w-full pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(s => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border-2 border-red-200 text-red-700 text-sm font-medium animate-fade-in"
                style={{boxShadow:'3px 3px 0 rgba(220,38,38,0.15)'}}>
                <AlertCircle size={16} className="shrink-0" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="clay-btn-primary w-full py-3 flex items-center justify-center gap-2 text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles size={18} />
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm text-gray-500 mt-5">
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button onClick={switchMode} className="text-orange-500 font-bold hover:text-orange-600 underline underline-offset-2">
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>

        {/* Feature hints */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { icon: <Code2 size={18} />, label: '20 Topics', color: 'clay-card-blue' },
            { icon: <BookOpen size={18} />, label: 'Track Progress', color: 'clay-card-green' },
            { icon: <Sparkles size={18} />, label: 'Stay Motivated', color: 'clay-card-purple' },
          ].map(({ icon, label, color }) => (
            <div key={label} className={`${color} p-3 text-center`}>
              <div className="flex justify-center text-gray-600 mb-1">{icon}</div>
              <p className="text-xs font-bold text-gray-600">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

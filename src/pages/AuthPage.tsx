// Authentication Page - Sign In / Sign Up
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import characterIcon from '@/assets/icons/character.png';

type AuthMode = 'signin' | 'signup' | 'verify';

export function AuthPage() {
  const navigate = useNavigate();
  const { signInUser, signUpUser, confirmSignUpUser } = useAuth();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInUser(email, password);
      navigate('/');
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signUpUser(email, password, name, phone || undefined);
      setMode('verify');
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await confirmSignUpUser(email, verificationCode);
      await signInUser(email, password);
      navigate('/');
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Invalid verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-br-blue to-br-sky px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <img 
            src={characterIcon} 
            alt="Blanket Run" 
            className="w-24 h-24 mx-auto mb-4 pixelated"
          />
          <h1 className="font-display text-4xl font-black text-white uppercase mb-2">
            Blanket Run
          </h1>
          <p className="text-white/80 text-sm">
            {mode === 'signin' && 'Sign in to continue'}
            {mode === 'signup' && 'Create your account'}
            {mode === 'verify' && 'Verify your email'}
          </p>
        </div>

        {/* Auth Form */}
        <div className="retro-card bg-white p-6">
          {/* Error Message */}
          {error && (
            <div className="bg-br-red/10 border-2 border-br-red text-br-red px-4 py-3 mb-4 text-sm">
              {error}
            </div>
          )}

          {/* Sign In Form */}
          {mode === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>

              <div className="text-center text-sm mt-4">
                <span className="text-gray-600">Don't have an account? </span>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className="text-br-orange font-bold hover:underline"
                >
                  Create Account
                </button>
              </div>
            </form>
          )}

          {/* Sign Up Form */}
          {mode === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-4">
              <Input
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
              />

              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />

              <Input
                label="Phone (Optional)"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
                required
              />

              <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded">
                Password must be at least 8 characters with uppercase, lowercase, and numbers.
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>

              <div className="text-center text-sm mt-4">
                <span className="text-gray-600">Already have an account? </span>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError('');
                  }}
                  className="text-br-orange font-bold hover:underline"
                >
                  Sign In
                </button>
              </div>
            </form>
          )}

          {/* Verification Form */}
          {mode === 'verify' && (
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="bg-br-sky/20 border-2 border-br-sky p-4 mb-4 text-sm">
                <p className="font-bold mb-1">Check your email!</p>
                <p className="text-gray-700">
                  We sent a verification code to <strong>{email}</strong>
                </p>
              </div>

              <Input
                label="Verification Code"
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="123456"
                required
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loading}
              >
                {loading ? 'Verifying...' : 'Verify & Sign In'}
              </Button>

              <div className="text-center text-sm mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setVerificationCode('');
                    setError('');
                  }}
                  className="text-br-orange font-bold hover:underline"
                >
                  Back to Sign Up
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-6 text-white/60 text-xs">
          <p>Secure authentication powered by AWS Cognito</p>
        </div>
      </div>
    </div>
  );
}

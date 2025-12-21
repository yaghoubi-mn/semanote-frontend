import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/mockApi';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { BookOpen, CheckCircle, ArrowLeft } from 'lucide-react';

type Step = 'EMAIL' | 'OTP' | 'DETAILS';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('EMAIL');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Form Data
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [tempToken, setTempToken] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [birthdate, setBirthdate] = useState('');

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.sendOtp({ email, mode: 'register' });
      setTempToken(res.temp_token);
      setStep('OTP');
      // For demo purposes, we alert the OTP
      alert('Demo: Your OTP is 123456');
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.verifyOtp({
        email,
        otp: parseInt(otp, 10),
        temp_token: tempToken
      });
      setStep('DETAILS');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.register({
        email,
        password,
        full_name: fullName,
        temp_token: tempToken,
        birthdate
      });
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="bg-primary p-2 rounded-lg">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Create account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:text-blue-500">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8 px-4">
            <div className={`h-2 w-1/3 rounded ${step === 'EMAIL' ? 'bg-primary' : 'bg-green-500'}`} />
            <div className={`h-2 w-1/3 rounded mx-2 ${step === 'EMAIL' ? 'bg-slate-200' : step === 'OTP' ? 'bg-primary' : 'bg-green-500'}`} />
            <div className={`h-2 w-1/3 rounded ${step === 'DETAILS' ? 'bg-primary' : 'bg-slate-200'}`} />
          </div>

          {error && (
             <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
               {error}
             </div>
          )}

          {step === 'EMAIL' && (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <Input
                label="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              <Button type="submit" className="w-full" isLoading={loading}>
                Send Verification Code
              </Button>
            </form>
          )}

          {step === 'OTP' && (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
               <div className="text-center mb-4">
                 <p className="text-sm text-slate-500">
                   We sent a code to <span className="font-semibold">{email}</span>
                 </p>
               </div>
              <Input
                label="Enter Verification Code"
                type="number"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                className="text-center tracking-widest text-lg"
              />
              <Button type="submit" className="w-full" isLoading={loading}>
                Verify Code
              </Button>
              <div className="text-center">
                 <button 
                  type="button" 
                  onClick={() => setStep('EMAIL')}
                  className="text-sm text-slate-500 hover:text-slate-700 flex items-center justify-center w-full"
                 >
                   <ArrowLeft className="w-4 h-4 mr-1"/> Change Email
                 </button>
              </div>
            </form>
          )}

          {step === 'DETAILS' && (
            <form onSubmit={handleRegister} className="space-y-4">
               <div className="flex items-center justify-center mb-4 text-green-600">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Email verified</span>
               </div>
              <Input
                label="Full Name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <Input
                label="Date of Birth"
                type="date"
                required
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
              />
              <Input
                label="Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="submit" className="w-full" isLoading={loading}>
                Complete Registration
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
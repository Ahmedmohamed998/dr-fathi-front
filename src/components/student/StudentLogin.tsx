import { useState } from 'react';
import { GraduationCap, Sparkles, BookOpen, Brain } from 'lucide-react';
import { Input } from '../shared/Input';
import { Button } from '../shared/Button';

interface StudentLoginProps {
  onLogin: () => void;
}

export function StudentLogin({ onLogin }: StudentLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Navy with geometric shapes */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy-gradient relative overflow-hidden items-center justify-center p-12">
        {/* Decorative diamond shapes */}
        <div className="diamond top-16 -left-10 animate-float" style={{ animationDelay: '0s' }} />
        <div className="diamond-filled top-32 right-20" style={{ animationDelay: '2s' }} />
        <div className="diamond-gold bottom-40 left-20 animate-float" style={{ animationDelay: '1s' }} />
        <div className="diamond top-1/2 right-10 w-48 h-48 animate-float" style={{ animationDelay: '3s' }} />
        <div className="diamond-filled bottom-20 right-40 w-16 h-16" />
        <div className="diamond-gold top-20 left-1/3 w-12 h-12 animate-float" style={{ animationDelay: '4s' }} />

        {/* Large decorative diamond in center background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rotate-45" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-white/5 rotate-45" />

        <div className="relative z-10 text-white max-w-lg animate-fade-in">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center">
              <GraduationCap className="text-navy-950" size={28} />
            </div>
            <span className="text-lg font-semibold text-gold-400">Dr. Fathy's Platform</span>
          </div>

          <h1 className="text-5xl font-bold leading-tight mb-6">
            AI in Asset
            <br />
            Management
          </h1>

          <p className="text-lg text-white/70 mb-10 leading-relaxed">
            Explore AI-powered learning designed to help you master CFA curriculum with personalized guidance and intelligent assessment.
          </p>

          <div className="grid grid-cols-3 gap-6">
            <div className="glass-card p-4 text-center">
              <Sparkles className="text-gold-400 mx-auto mb-2" size={24} />
              <p className="text-sm font-medium">AI-Powered</p>
              <p className="text-xs text-white/50 mt-1">Adaptive Learning</p>
            </div>
            <div className="glass-card p-4 text-center">
              <BookOpen className="text-gold-400 mx-auto mb-2" size={24} />
              <p className="text-sm font-medium">CFA Curriculum</p>
              <p className="text-xs text-white/50 mt-1">Complete Coverage</p>
            </div>
            <div className="glass-card p-4 text-center">
              <Brain className="text-gold-400 mx-auto mb-2" size={24} />
              <p className="text-sm font-medium">Smart Quizzes</p>
              <p className="text-xs text-white/50 mt-1">Track Progress</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - White with form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md animate-slide-up">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-900 rounded-xl mb-4">
              <GraduationCap className="text-gold-400" size={32} />
            </div>
            <h2 className="text-xl font-bold text-navy-950">Dr. Fathy's Platform</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <div className="text-center mb-8">
              <div className="hidden lg:inline-flex items-center justify-center w-14 h-14 bg-navy-900 rounded-xl mb-4">
                <GraduationCap className="text-gold-400" size={28} />
              </div>
              <h1 className="text-2xl font-bold text-navy-950 mb-2">
                Welcome Back
              </h1>
              <p className="text-sm text-gray-500">
                Sign in to continue your learning journey
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email"
                type="email"
                placeholder="your.email@student.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="submit" className="w-full" size="lg">
                Sign In
              </Button>
            </form>

            <div className="mt-8 flex items-center justify-center space-x-2">
              <div className="px-3 py-1.5 bg-navy-900/5 rounded-full text-xs font-medium text-navy-800">
                AI Adaptive Engine
              </div>
              <div className="px-3 py-1.5 bg-navy-900/5 rounded-full text-xs font-medium text-navy-800">
                Human-Supervised
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

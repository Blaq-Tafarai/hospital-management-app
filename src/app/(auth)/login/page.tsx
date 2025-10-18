'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Input from "@/components/ui/inputField";
import { Mail, Lock, ArrowRight, LogIn} from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ top: string; left: string; animation: string; delay: string }>>([]);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 20 }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animation: `particle-float ${10 + Math.random() * 20}s linear infinite`,
      delay: `${Math.random() * 5}s`
    }));
    setParticles(generatedParticles);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 overflow-hidden">
      {/* Advanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div 
          className="absolute w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"
          style={{
            top: '10%',
            left: '5%',
            animation: 'float 20s ease-in-out infinite'
          }}
        ></div>
        <div 
          className="absolute w-[500px] h-[500px] bg-primary/8 rounded-full blur-3xl animate-pulse"
          style={{
            bottom: '10%',
            right: '5%',
            animationDelay: '2s',
            animation: 'float 25s ease-in-out infinite reverse'
          }}
        ></div>
        <div 
          className="absolute w-64 h-64 bg-primary/6 rounded-full blur-3xl animate-pulse"
          style={{
            top: '50%',
            left: '50%',
            animationDelay: '4s',
            animation: 'float 15s ease-in-out infinite'
          }}
        ></div>

        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, currentColor 1px, transparent 1px),
                linear-gradient(to bottom, currentColor 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
              color: 'var(--primary)',
              opacity: 0.1,
              transform: `perspective(500px) rotateX(60deg) translateY(-50%)`,
              transformOrigin: 'center center'
            }}
          ></div>
        </div>

        {/* Floating Particles */}
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              top: particle.top,
              left: particle.left,
              animation: particle.animation,
              animationDelay: particle.delay
            }}
          ></div>
        ))}

        {/* Scanning Lines */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              var(--primary) 2px,
              var(--primary) 4px
            )`,
            opacity: 0.03,
            animation: 'scan 8s linear infinite'
          }}
        ></div>

        {/* Interactive Light Follow */}
        <div
          className="absolute w-96 h-96 bg-primary/5 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            left: `${mousePosition.x - 192}px`,
            top: `${mousePosition.y - 192}px`,
            pointerEvents: 'none'
          }}
        ></div>

        {/* Geometric Shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-primary/10 rotate-45 animate-spin" style={{ animationDuration: '30s' }}></div>
        <div className="absolute bottom-32 left-32 w-24 h-24 border border-primary/10 rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-1/3 left-1/4 w-16 h-16 border-2 border-primary/10" style={{ animation: 'float 12s ease-in-out infinite' }}></div>

        {/* Glowing Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--primary)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,100 Q250,50 500,100 T1000,100"
            stroke="url(#line-gradient)"
            strokeWidth="2"
            fill="none"
            style={{ animation: 'path-draw 8s ease-in-out infinite' }}
          />
          <path
            d="M1920,200 Q1500,400 1200,200 T0,200"
            stroke="url(#line-gradient)"
            strokeWidth="2"
            fill="none"
            style={{ animation: 'path-draw 10s ease-in-out infinite', animationDelay: '2s' }}
          />
        </svg>

        {/* Radial Gradient Overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, var(--background) 100%)',
            opacity: 0.7
          }}
        ></div>
      </div>

      <div className="w-full md:w-[400px] lg:w-[600px] relative z-10">
        <div className="card relative overflow-hidden">

          {/* Card Content */}
          <div className="text-center mb-8 relative">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4 transition-all duration-300 hover:scale-110 hover:rotate-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 group-hover:scale-150 transition-transform duration-500"></div>
              <Lock className="w-8 h-8 text-primary relative z-10" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to continue to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 relative">
            {/* Email Input with Icon */}
            <div className="relative group">
              <div className="">
                <Input
                  startIcon={<Mail className="w-5 h-5" />}
                  type="email"
                  placeholder="Enter your email"
                  label="Email"
                  required
                  variant="outline"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="transition-all duration-200"
                />
              </div>
            </div>

            {/* Password Input with Toggle */}
            <div className="relative group">
              <div className="">
                <Input
                  startIcon={<Lock className="w-5 h-5" />}
                  placeholder="Enter your password"
                  label="Password"
                  type="password"
                  required
                  variant="outline"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-12 transition-all duration-200"
                />
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <Checkbox className="transition-all duration-200" checked={rememberMe} onChange={(checked) => setRememberMe(checked)} />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-primary hover:underline font-medium transition-all duration-200 hover:translate-x-0.5 inline-flex items-center gap-1">Forgot password?</Link>
            </div>

            {/* Submit Button with Loading State */}
            <Button 
              variant="primary"
              size="lg"
              disabled={isLoading}
              type="submit"
              className="w-full group relative overflow-hidden"
              loading={isLoading}
            >
              Sign In
              <LogIn className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background/20 px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button 
                type="button"
                variant="outline" 
                className="w-full transition-all duration-200 hover:bg-muted/50 hover:scale-105 hover:shadow-md"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              <Button 
                type="button"
                variant="outline" 
                className="w-full transition-all duration-200 hover:bg-muted/50 hover:scale-105 hover:shadow-md"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
                GitHub
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
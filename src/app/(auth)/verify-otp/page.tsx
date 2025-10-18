'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import Input from "@/components/ui/inputField";
import { Shield, ArrowRight, Send, CheckCircle, Clock, ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function VerifyOTPPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ top: string; left: string; animation: string; delay: string }>>([]);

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

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setCanResend(true);
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP');
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsVerified(true);
    }, 1000);
  };

  const handleResend = () => {
    setTimeLeft(300);
    setCanResend(false);
    setOtp('');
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

          

          {!isVerified ? (
            <>
              {/* Card Content */}
              <div className="text-center mb-8 relative">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4 transition-all duration-300 hover:scale-110 hover:rotate-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-primary/5 group-hover:scale-150 transition-transform duration-500"></div>
                  <Shield className="w-8 h-8 text-primary relative z-10" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">Verify OTP</h1>
                <p className="text-muted-foreground">Enter the 6-digit code sent to your email</p>
              </div>

              {/* Timer */}
              <div className={`flex items-center justify-center gap-2 p-3 rounded-lg ${timeLeft > 60 ? 'bg-green-500/10 border border-green-500' : 'bg-red-500/10 border border-red-500'}`}>
                <Clock className={`h-4 w-4 ${timeLeft > 60 ? 'text-green-600' : 'text-red-600'}`} />
                <span className={`text-sm font-semibold ${timeLeft > 60 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatTime(timeLeft)} remaining
                </span>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 my-8">
                <div className="space-y-2">
                  <Input
                    label="OTP Code"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    required
                    className="text-center text-2xl tracking-widest font-mono"
                  />
                  <p className="text-xs text-muted-foreground text-center">
                    {otp.length}/6 digits entered
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 font-semibold transition-all duration-300"
                  disabled={isLoading || otp.length !== 6}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-background border-t-current rounded-full animate-spin"></div>
                      Verifying...
                    </span>
                  ) : (
                    <>
                      <Shield className="mr-2 h-4 w-4" />
                      Verify OTP
                    </>
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border pt-6"></div>
                </div>
              </div>

              {/* Resend section */}
              <div className="text-center space-y-3">
                <p className="text-sm text-muted-foreground mb-6">
                  Didn't receive the code?
                </p>
                {canResend ? (
                  <Button
                    onClick={handleResend}
                    variant="outline"
                    className="w-full"
                  >
                    Resend OTP
                  </Button>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Resend available in {formatTime(timeLeft)}
                  </p>
                )}
              </div>

              {/* Footer link */}
              <Link
                href="/forgot-password"
                className="inline-flex items-center justify-center w-full text-sm text-primary hover:underline transition-colors mt-6"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Forgot Password
              </Link>
            </>
          ) : (
            <>
              {/* Success state */}
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 animate-fade-in">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-foreground">OTP Verified</h2>
                  <p className="text-muted-foreground text-sm">
                    Your email has been verified successfully. You can now reset your password.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4">
                <Link href="/update-password" className="block">
                  <Button className="w-full h-11 font-semibold">
                    <ShieldCheck className="mr-2 h-4 w-4" />
                    Reset Password
                  </Button>
                </Link>
                {/* <Link href="/login" className="block">
                  <Button variant="outline" className="w-full h-11">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Login
                  </Button>
                </Link> */}
              </div>

              {/* Bottom text */}
              <p className="text-xs text-muted-foreground relative text-center mt-6">
                Having trouble? <a href="/support" className="text-primary hover:underline">Contact support</a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

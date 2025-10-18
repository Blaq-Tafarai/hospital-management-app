'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import Input from "@/components/ui/inputField";
import { Lock, ArrowRight, Send, Check, X, AlertCircle, CheckCircle, LogIn } from 'lucide-react';
import Link from 'next/link';

export default function UpdatePasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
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

  // Password strength indicators
  const passwordRequirements = {
    length: newPassword.length >= 8,
    uppercase: /[A-Z]/.test(newPassword),
    lowercase: /[a-z]/.test(newPassword),
    number: /[0-9]/.test(newPassword),
    special: /[!@#$%^&*]/.test(newPassword),
  }

  const allRequirementsMet = Object.values(passwordRequirements).every(req => req)
  const passwordsMatch = newPassword && confirmPassword && newPassword === confirmPassword

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (!allRequirementsMet) {
      setError('Password does not meet all requirements')
      return
    }

    if (!passwordsMatch) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
    }, 1000)
  }

  const RequirementItem = ({ met, label }: { met: boolean; label: string }) => (
    <div className="flex items-center gap-2 text-sm">
      {met ? (
        <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
      ) : (
        <X className="h-4 w-4 text-muted-foreground flex-shrink-0" />
      )}
      <span className={met ? 'text-foreground' : 'text-muted-foreground'}>
        {label}
      </span>
    </div>
  )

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
        <div className="card overflow-hidden">

          {!isSuccess ? (
            <>
              {/* Card Content */}
              <div className="text-center mb-8 relative">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4 transition-all duration-300 hover:scale-110 hover:rotate-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-primary/5 group-hover:scale-150 transition-transform duration-500"></div>
                  <Lock className="w-8 h-8 text-primary relative z-10" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">Update Password</h1>
                <p className="text-muted-foreground">Enter your new password</p>
              </div>
              
              {/* Error message */}
              {error && (
                <div className="flex gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20 mb-6">
                  <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5 relative">
                {/* New Password Input with Icon */}
                <div className="space-y-2">
                  <div className="relative group">
                    <div className="">
                      <Input
                        startIcon={<Lock className="w-5 h-5" />}
                        type="password"
                        placeholder="Enter new password"
                        label="New Password"
                        required
                        variant="outline"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Password strength requirements */}
                  {newPassword && (
                    <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                      <p className="text-xs font-semibold text-foreground">Password Requirements:</p>
                      <div className="space-y-2">
                        <RequirementItem met={passwordRequirements.length} label="At least 8 characters" />
                        <RequirementItem met={passwordRequirements.uppercase} label="One uppercase letter" />
                        <RequirementItem met={passwordRequirements.lowercase} label="One lowercase letter" />
                        <RequirementItem met={passwordRequirements.number} label="One number" />
                        <RequirementItem met={passwordRequirements.special} label="One special character (!@#$%^&*)" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password Input with Icon */}
                <div className="space-y-2">
                  <div className="relative group">
                    <div className="">
                      <Input
                        startIcon={<Lock className="w-5 h-5" />}
                        type="password"
                        placeholder="Confirm new password"
                        label="Confirm Password"
                        required
                        variant="outline"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Password match indicator */}
                  {confirmPassword && (
                    <div className={`flex items-center gap-2 p-3 rounded-lg ${passwordsMatch ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                      {passwordsMatch ? (
                        <>
                          <Check className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-green-600 font-medium">Passwords match</span>
                        </>
                      ) : (
                        <>
                          <X className="h-4 w-4 text-red-500" />
                          <span className="text-sm text-red-600 font-medium">Passwords do not match</span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Submit Button with Loading State */}
                <Button
                  variant="primary"
                  size="lg"
                  disabled={isLoading || !allRequirementsMet || !passwordsMatch}
                  type="submit"
                  className="w-full group relative overflow-hidden"
                  loading={isLoading}
                >
                  <Lock className="mr-2 h-4 w-4" />
                  Update Password
                </Button>
              </form>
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
                  <h2 className="text-2xl font-bold text-foreground">Password Updated</h2>
                  <p className="text-muted-foreground text-sm">
                    Your password has been successfully updated. You can now log in with your new password.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4">
                <Link href="/login" className="block">
                  <Button className="w-full h-11 font-semibold">
                    <LogIn className="mr-2 h-4 w-4" />
                    Log In
                  </Button>
                </Link>
              </div>
            </>
          )}

          {/* Bottom text */}
          <p className="text-xs text-muted-foreground text-center mt-6">
            Need help? <a href="/support" className="text-primary hover:underline">Contact support</a>
          </p>
        </div>
      </div>
    </div>
  );
}

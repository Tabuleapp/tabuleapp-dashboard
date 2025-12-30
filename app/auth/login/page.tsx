"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"
import { ParticleBackground } from "@/components/particle-background"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Loader2, Mail, Lock, ArrowRight, Cpu, Shield, Zap } from "lucide-react"

export default function LoginPage() {
  const { login, loginWithGoogle } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    const result = await login(email, password)
    if (!result.success) {
      setError(result.error || "Invalid credentials. Please try again.")
    }
    setIsLoading(false)
  }

  const handleGoogleSignIn = async () => {
    setError("")
    setIsGoogleLoading(true)
    const result = await loginWithGoogle()
    if (!result.success) {
      setError(result.error || "Failed to sign in with Google.")
    }
    setIsGoogleLoading(false)
  }

  return (
    <div className="relative min-h-screen flex overflow-hidden">
      <ParticleBackground />

      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-between p-12">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center">
              <Image
                src="/Logo.svg"
                alt="TabuleApp Logo"
                width={64}
                height={64}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="text-3xl font-bold text-white tracking-tight">
              Tabule<span className="text-[#00FFE5]">App</span>
            </span>
          </div>

          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            AI-Powered
            <br />
            <span className="text-[#00FFE5] text-glow">IoT Monitoring</span>
            <br />
            Platform
          </h1>
          <p className="text-[#7d8a99] text-lg max-w-md">
            Enterprise-grade device management with predictive analytics, anomaly detection, and intelligent automation.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="space-y-4">
          <div className="glass-card rounded-xl p-4 flex items-center gap-4 max-w-sm">
            <div className="w-10 h-10 rounded-lg bg-[#00FFE5]/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#00FFE5]" />
            </div>
            <div>
              <p className="text-white font-medium">10,000+ Devices</p>
              <p className="text-[#7d8a99] text-sm">Real-time monitoring</p>
            </div>
          </div>
          <div className="glass-card rounded-xl p-4 flex items-center gap-4 max-w-sm">
            <div className="w-10 h-10 rounded-lg bg-[#00FFE5]/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#00FFE5]" />
            </div>
            <div>
              <p className="text-white font-medium">99.9% Uptime</p>
              <p className="text-[#7d8a99] text-sm">Enterprise reliability</p>
            </div>
          </div>
          <div className="glass-card rounded-xl p-4 flex items-center gap-4 max-w-sm">
            <div className="w-10 h-10 rounded-lg bg-[#00FFE5]/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#00FFE5]" />
            </div>
            <div>
              <p className="text-white font-medium">AI Predictions</p>
              <p className="text-[#7d8a99] text-sm">Prevent failures before they happen</p>
            </div>
          </div>
        </div>

        <p className="text-[#7d8a99] text-sm">Trusted by 500+ enterprises worldwide</p>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 relative z-10 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center">
              <Image
                src="/Logo.svg"
                alt="TabuleApp Logo"
                width={56}
                height={56}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              Tabule<span className="text-[#00FFE5]">App</span>
            </span>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
              <p className="text-[#7d8a99]">Sign in to your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#7d8a99]">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7d8a99]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 bg-[#0a2d5c]/50 border-[#00FFE5]/20 text-white placeholder:text-[#7d8a99]/50 focus:border-[#00FFE5] focus:ring-[#00FFE5]/20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-[#7d8a99]">
                    Password
                  </Label>
                  <Link href="#" className="text-sm text-[#00FFE5] hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7d8a99]" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12 bg-[#0a2d5c]/50 border-[#00FFE5]/20 text-white placeholder:text-[#7d8a99]/50 focus:border-[#00FFE5] focus:ring-[#00FFE5]/20"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7d8a99] hover:text-[#00FFE5]"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-[#ff4757]/20 border border-[#ff4757]/30 text-[#ff4757] text-sm">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                className="w-full h-12 bg-gradient-to-r from-[#00FFE5] to-[#00d4be] text-[#030a14] font-semibold hover:opacity-90 transition-all glow-teal"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#7d8a99]">
                Don&apos;t have an account?{" "}
                <Link href="/auth/register" className="text-[#00FFE5] hover:underline font-medium">
                  Create account
                </Link>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-[#00FFE5]/10">
              <p className="text-center text-[#7d8a99] text-sm mb-4">Or continue with</p>
              <Button
                type="button"
                variant="outline"
                onClick={handleGoogleSignIn}
                disabled={isLoading || isGoogleLoading}
                className="w-full h-11 bg-transparent border-[#00FFE5]/20 text-white hover:bg-[#00FFE5]/10 hover:border-[#00FFE5]/40"
              >
                {isGoogleLoading ? (
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                ) : (
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                )}
                Continue with Google
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

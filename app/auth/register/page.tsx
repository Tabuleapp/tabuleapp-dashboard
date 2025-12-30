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

import { Eye, EyeOff, Loader2, Mail, Lock, User, ArrowRight, Building, CheckCircle2 } from "lucide-react"

export default function RegisterPage() {
  const { register, loginWithGoogle } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [error, setError] = useState("")

  const passwordStrength = () => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return strength
  }

  const strengthColors = ["bg-[#ff4757]", "bg-[#ffa502]", "bg-[#ffa502]", "bg-[#00FFE5]"]
  const strengthLabels = ["Weak", "Fair", "Good", "Strong"]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setIsLoading(true)
    const result = await register(email, password, name)
    if (!result.success) {
      setError(result.error || "Registration failed. Please try again.")
    }
    setIsLoading(false)
  }

  const handleGoogleSignUp = async () => {
    setError("")
    setIsGoogleLoading(true)
    const result = await loginWithGoogle()
    if (!result.success) {
      setError(result.error || "Failed to sign up with Google.")
    }
    setIsGoogleLoading(false)
  }

  return (
    <div className="relative min-h-screen flex overflow-hidden">
      <ParticleBackground />

      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-center p-12">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <Image
                src="/Logo.svg"
                alt="TabuleApp Logo"
                width={48}
                height={48}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="text-3xl font-bold text-white tracking-tight">
              Tabule<span className="text-[#00FFE5]">App</span>
            </span>
          </div>

          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Start Your
            <br />
            <span className="text-[#00FFE5] text-glow">IoT Journey</span>
            <br />
            Today
          </h1>
          <p className="text-[#7d8a99] text-lg max-w-md">
            Join 500+ enterprises using TabuleApp to monitor and optimize their IoT infrastructure.
          </p>

          {/* Benefits List */}
          <div className="space-y-6 mt-12">
            {[
              "14-day free trial, no credit card required",
              "Connect up to 100 devices instantly",
              "AI-powered anomaly detection included",
              "24/7 priority support access",
              "Full API access for integrations",
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="w-5 h-5 text-[#00FFE5]" />
                </div>
                <span className="text-white text-lg font-medium leading-tight">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-1/2 relative z-10 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center">
              <Image
                src="/Logo.svg"
                alt="TabuleApp Logo"
                width={40}
                height={40}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              Tabule<span className="text-[#00FFE5]">App</span>
            </span>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Create your account</h2>
              <p className="text-[#7d8a99]">Start your 14-day free trial</p>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignUp}
              disabled={isLoading || isGoogleLoading}
              className="w-full h-11 mb-6 bg-transparent border-[#00FFE5]/20 text-white hover:bg-[#00FFE5]/10 hover:border-[#00FFE5]/40"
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
              Sign up with Google
            </Button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#00FFE5]/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#061525] text-[#7d8a99]">Or sign up with email</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#7d8a99]">
                  Full Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7d8a99]" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 h-11 bg-[#0a2d5c]/50 border-[#00FFE5]/20 text-white placeholder:text-[#7d8a99]/50 focus:border-[#00FFE5] focus:ring-[#00FFE5]/20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#7d8a99]">
                  Work Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7d8a99]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-11 bg-[#0a2d5c]/50 border-[#00FFE5]/20 text-white placeholder:text-[#7d8a99]/50 focus:border-[#00FFE5] focus:ring-[#00FFE5]/20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-[#7d8a99]">
                  Company Name (Optional)
                </Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7d8a99]" />
                  <Input
                    id="company"
                    type="text"
                    placeholder="Your company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="pl-10 h-11 bg-[#0a2d5c]/50 border-[#00FFE5]/20 text-white placeholder:text-[#7d8a99]/50 focus:border-[#00FFE5] focus:ring-[#00FFE5]/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#7d8a99]">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7d8a99]" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-11 bg-[#0a2d5c]/50 border-[#00FFE5]/20 text-white placeholder:text-[#7d8a99]/50 focus:border-[#00FFE5] focus:ring-[#00FFE5]/20"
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
                {password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-colors ${i < passwordStrength() ? strengthColors[passwordStrength() - 1] : "bg-[#7d8a99]/30"
                            }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-[#7d8a99]">
                      Password strength:{" "}
                      {passwordStrength() > 0 ? strengthLabels[passwordStrength() - 1] : "Enter password"}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-[#7d8a99]">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7d8a99]" />
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10 h-11 bg-[#0a2d5c]/50 border-[#00FFE5]/20 text-white placeholder:text-[#7d8a99]/50 focus:border-[#00FFE5] focus:ring-[#00FFE5]/20"
                    required
                  />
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
                className="w-full h-12 bg-gradient-to-r from-[#00FFE5] to-[#00d4be] text-[#030a14] font-semibold hover:opacity-90 transition-all glow-teal mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#7d8a99]">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-[#00FFE5] hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

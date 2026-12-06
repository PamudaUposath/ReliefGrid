'use client'

import React, { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { UserRole } from '@/types'

const signUpSchema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters.').max(100),
  email: z.string().email('Please enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .regex(/[A-Z]/, 'Password must include an uppercase letter.')
    .regex(/[0-9]/, 'Password must include a number.'),
  confirm_password: z.string(),
  role: z.enum(['donor', 'community_rep', 'volunteer'] as const),
  district: z.string().min(1, 'Please select your district.'),
}).refine((d) => d.password === d.confirm_password, {
  message: 'Passwords do not match.',
  path: ['confirm_password'],
})

type SignUpValues = z.infer<typeof signUpSchema>

const ROLE_INFO = {
  donor: 'Offer resources and track where your donations go.',
  community_rep: 'Submit and manage resource requests for your community.',
  volunteer: 'Deliver resources and confirm receipt for communities.',
}

export default function SignUpPage() {
  return (
    <Suspense fallback={<div className="animate-pulse space-y-4"><div className="h-8 bg-muted rounded" /><div className="h-8 bg-muted rounded" /></div>}>
      <SignUpForm />
    </Suspense>
  )
}

function SignUpForm() {
  const router = useRouter()
  const params = useSearchParams()
  const defaultRole = (params.get('role') as UserRole) || 'donor'

  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      role: ['donor', 'community_rep', 'volunteer'].includes(defaultRole)
        ? (defaultRole as 'donor' | 'community_rep' | 'volunteer')
        : 'donor',
    },
  })

  const selectedRole = watch('role')

  const onSubmit = async (data: SignUpValues) => {
    setServerError(null)
    try {
      // In production: call Amplify Auth sign-up
      // Users cannot assign themselves coordinator or admin roles
      setSubmitted(true)
    } catch {
      setServerError('Registration failed. Please try again.')
    }
  }

  if (submitted) {
    return (
      <div className="text-center space-y-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mx-auto">
          <span className="text-2xl">✓</span>
        </div>
        <h2 className="text-xl font-bold">Check your email</h2>
        <p className="text-muted-foreground text-sm">
          We&apos;ve sent a verification link to your email address. Please verify your account to continue.
        </p>
        <p className="text-xs text-muted-foreground">
          Note: Email verification requires a configured backend. For demonstration, use the{' '}
          <Link href="/demo" className="text-primary hover:underline">live demo</Link>.
        </p>
        <Button asChild className="w-full">
          <Link href="/auth/signin">Go to Sign In</Link>
        </Button>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="text-muted-foreground mt-1">Join the ReliefGrid community.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Role selection */}
        <div className="space-y-1.5">
          <Label>I want to join as</Label>
          <div className="grid grid-cols-3 gap-2">
            {(['donor', 'community_rep', 'volunteer'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setValue('role', role)}
                className={`rounded-lg border p-2.5 text-center text-xs transition-all ${
                  selectedRole === role
                    ? 'border-primary bg-primary/5 text-primary font-medium'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {role === 'donor' ? '❤️ Donor' : role === 'community_rep' ? '🏘️ Community Rep' : '🚐 Volunteer'}
              </button>
            ))}
          </div>
          {selectedRole && (
            <p className="text-xs text-muted-foreground flex items-start gap-1.5 p-2 bg-blue-50 rounded-lg">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-blue-600" />
              {ROLE_INFO[selectedRole]}
            </p>
          )}
          {errors.role && (
            <p className="text-xs text-destructive">{errors.role.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="full_name">Full Name</Label>
          <div className="relative">
            <User className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="full_name"
              placeholder="Your full name"
              className="pl-9"
              error={errors.full_name?.message}
              autoComplete="name"
              {...register('full_name')}
            />
          </div>
          {errors.full_name && <p className="text-xs text-destructive">{errors.full_name.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="pl-9"
              error={errors.email?.message}
              autoComplete="email"
              {...register('email')}
            />
          </div>
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="district">District</Label>
          <Select onValueChange={(v) => setValue('district', v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select your district" />
            </SelectTrigger>
            <SelectContent>
              {['Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Galle', 'Jaffna', 'Batticaloa', 'Trincomalee'].map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.district && <p className="text-xs text-destructive">{errors.district.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Min 8 chars, uppercase, number"
              className="pl-9 pr-9"
              error={errors.password?.message}
              autoComplete="new-password"
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm_password">Confirm Password</Label>
          <Input
            id="confirm_password"
            type="password"
            placeholder="Repeat password"
            error={errors.confirm_password?.message}
            autoComplete="new-password"
            {...register('confirm_password')}
          />
          {errors.confirm_password && <p className="text-xs text-destructive">{errors.confirm_password.message}</p>}
        </div>

        {serverError && (
          <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive flex gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            {serverError}
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          By registering, you agree to our{' '}
          <Link href="/terms" className="text-primary hover:underline">Terms of Use</Link>
          {' '}and{' '}
          <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
        </div>

        <Button type="submit" className="w-full" loading={isSubmitting}>
          Create Account
        </Button>
      </form>

      <div className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/auth/signin" className="text-primary hover:underline font-medium">Sign in</Link>
      </div>
    </div>
  )
}

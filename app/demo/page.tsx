'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Zap,
  ArrowRight,
  Users,
  Heart,
  ClipboardList,
  CheckCircle2,
  Truck,
  BarChart2,
  Map,
  User,
  AlertTriangle,
  Play,
  RefreshCw,
  Star,
  Activity,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PublicHeader } from '@/components/layout/header'
import {
  DEMO_REQUESTS,
  DEMO_DONATIONS,
  DEMO_ALLOCATIONS,
  DEMO_DELIVERIES,
  DEMO_IMPACT_STATS,
  DEMO_REGIONAL_SHORTAGES,
  DEMO_USERS,
} from '@/lib/demo-data'
import { generateRecommendations } from '@/lib/matching-engine'
import { formatNumber } from '@/lib/utils'
import type { UserRole } from '@/types'

const DEMO_ROLES: { role: UserRole; label: string; icon: React.ComponentType<{ className?: string }>; description: string; colour: string }[] = [
  { role: 'coordinator', label: 'Coordinator', icon: BarChart2, description: 'Verify requests, approve allocations, resolve conflicts', colour: 'bg-purple-50 border-purple-200 text-purple-700' },
  { role: 'donor', label: 'Donor', icon: Heart, description: 'Offer resources, view matching recommendations, track donations', colour: 'bg-rose-50 border-rose-200 text-rose-700' },
  { role: 'community_rep', label: 'Community Rep', icon: Users, description: 'Submit and track community resource requests', colour: 'bg-blue-50 border-blue-200 text-blue-700' },
  { role: 'volunteer', label: 'Volunteer', icon: Truck, description: 'Browse delivery assignments, confirm pickups and deliveries', colour: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
]

const DEMO_TOUR_STEPS = [
  { step: 1, title: 'View the Dashboard', description: 'Explore real-time impact metrics, priority requests and regional shortages.', href: '/dashboard', icon: BarChart2 },
  { step: 2, title: 'Review Resource Requests', description: 'See verified community requests with priority levels and allocation progress.', href: '/requests', icon: ClipboardList },
  { step: 3, title: 'Explore Matching Engine', description: 'View transparent scoring recommendations with full explanations.', href: '/matching', icon: Zap },
  { step: 4, title: 'Resource Gap Radar', description: 'Interactive map showing regional shortages and available resources.', href: '/map', icon: Map },
]

export default function DemoPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<UserRole>('coordinator')
  const [demoStarted, setDemoStarted] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  const recommendations = generateRecommendations(DEMO_REQUESTS, DEMO_DONATIONS)

  const handleStartDemo = (role: UserRole) => {
    // Set demo state in localStorage
    localStorage.setItem('reliefgrid_demo_mode', 'true')
    localStorage.setItem('reliefgrid_demo_role', role)
    const user = DEMO_USERS.find((u) => u.role === role)
    localStorage.setItem('reliefgrid_demo_name', user?.full_name || role)
    router.push('/dashboard')
  }

  const handleResetDemo = () => {
    localStorage.removeItem('reliefgrid_demo_mode')
    localStorage.removeItem('reliefgrid_demo_role')
    localStorage.removeItem('reliefgrid_demo_name')
    setDemoStarted(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />

      <div className="container mx-auto px-4 pt-24 pb-16 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-sm text-amber-700 mb-6">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span className="font-medium">DEMO ENVIRONMENT</span>
            <span>— Synthetic data only. No real resources.</span>
          </div>

          <h1 className="text-4xl font-bold mb-4">
            Explore ReliefGrid Live Demo
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No account required. Explore every feature with realistic synthetic data.
            Switch between roles to see each perspective.
          </p>
        </div>

        {/* Role selector */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Choose Your Demo Role
            </CardTitle>
            <CardDescription>
              Each role has a purpose-built dashboard and feature set.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {DEMO_ROLES.map((r) => (
                <button
                  key={r.role}
                  onClick={() => setSelectedRole(r.role)}
                  className={`text-left rounded-xl border-2 p-4 transition-all hover:shadow-md ${
                    selectedRole === r.role
                      ? `${r.colour} ring-2 ring-offset-2 ring-current`
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <r.icon className="h-6 w-6 mb-2" />
                  <div className="font-semibold text-sm">{r.label}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {r.description}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button size="lg" className="flex-1" onClick={() => handleStartDemo(selectedRole)}>
                <Play className="h-5 w-5" />
                Start Demo as {DEMO_ROLES.find((r) => r.role === selectedRole)?.label}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Guided tour */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-500" />
              Guided Demo Tour
            </CardTitle>
            <CardDescription>
              Follow these steps to see the full platform workflow.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {DEMO_TOUR_STEPS.map((step, index) => (
                <div
                  key={step.step}
                  className="flex gap-3 rounded-xl border border-border p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <step.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{step.title}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      {step.description}
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStartDemo(selectedRole)}
                      asChild
                    >
                      <span className="cursor-pointer">
                        Go to {step.title.split(' ')[step.title.split(' ').length - 1]}
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Demo data preview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <ClipboardList className="h-4 w-4" />
                Sample Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DEMO_REQUESTS.slice(0, 2).map((req) => (
                  <div key={req.id} className="text-xs border border-border rounded-lg p-2.5">
                    <div className="font-medium truncate">{req.title}</div>
                    <div className="text-muted-foreground mt-0.5">
                      {req.district} · {req.household_count} households
                    </div>
                    <Badge variant={req.status === 'verified' ? 'success' : 'info'} className="mt-1 text-[10px]">
                      {req.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Zap className="h-4 w-4 text-purple-600" />
                Matching Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recommendations.slice(0, 2).map((rec) => (
                  <div key={rec.id} className="text-xs border border-border rounded-lg p-2.5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-emerald-600">{rec.score}/100</span>
                      <span className="text-muted-foreground">match score</span>
                    </div>
                    <div className="text-muted-foreground line-clamp-2">
                      {rec.explanation[0]}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Activity className="h-4 w-4 text-teal-600" />
                Impact Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-xs">
                {[
                  { label: 'Households assisted', value: formatNumber(DEMO_IMPACT_STATS.households_assisted) },
                  { label: 'Requests fulfilled', value: DEMO_IMPACT_STATS.total_fulfilled_requests },
                  { label: 'Delivery success rate', value: `${DEMO_IMPACT_STATS.volunteer_completion_rate}%` },
                  { label: 'Avg allocation time', value: `${DEMO_IMPACT_STATS.avg_verification_to_allocation_hours}h` },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
                <div className="mt-2 p-1.5 bg-amber-50 rounded text-[10px] text-amber-700 text-center">
                  Synthetic data
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Important notes */}
        <Card className="border-blue-100 bg-blue-50/50 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm text-blue-800 mb-2">About This Demo</h3>
            <ul className="space-y-1 text-xs text-blue-700">
              <li>• All data is synthetic. No real community members, donors or volunteers.</li>
              <li>• Your demo session is isolated from production data.</li>
              <li>• Final resource allocations cannot be performed in demo mode.</li>
              <li>• All demo data resets between sessions.</li>
              <li>• This platform is not an official emergency response service.</li>
            </ul>
          </CardContent>
        </Card>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Ready to coordinate real relief efforts?
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/auth/signup">
                Register Your Account
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

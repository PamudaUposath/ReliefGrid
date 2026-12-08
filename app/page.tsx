import React from 'react'
import Link from 'next/link'
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Zap,
  Map,
  Users,
  Heart,
  TrendingUp,
  Globe,
  ShieldCheck,
  AlertTriangle,
  ChevronDown,
  Github,
  Star,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PublicHeader } from '@/components/layout/header'
import { DEMO_IMPACT_STATS } from '@/lib/demo-data'
import { formatNumber } from '@/lib/utils'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader transparent />

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden pt-16">
        <div className="absolute inset-0 gradient-brand opacity-5" />
        <div className="container mx-auto px-4 pt-24 pb-20 text-center">
          {/* Demo banner */}
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-sm text-amber-700 mb-8">
            <Star className="h-3.5 w-3.5" />
            {/* <span>AWS Amplify Hackathon 2026/27 — #social-good</span> */}
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
            Connect Community Needs
            <br />
            <span className="text-teal-600">With Available Resources</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance">
            ReliefGrid prevents duplicate aid and unfilled shortages during disasters
            by intelligently matching verified community requests with available donations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Button size="xl" asChild>
              <Link href="/demo">
                <Zap className="h-5 w-5" />
                Explore Live Demo
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="/auth/signup">
                <Heart className="h-5 w-5" />
                Start Helping
              </Link>
            </Button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: 'Requests Fulfilled', value: formatNumber(DEMO_IMPACT_STATS.total_fulfilled_requests), icon: CheckCircle2, colour: 'text-emerald-600' },
              { label: 'Households Assisted', value: formatNumber(DEMO_IMPACT_STATS.households_assisted), icon: Users, colour: 'text-teal-600' },
              { label: 'Donations Matched', value: formatNumber(DEMO_IMPACT_STATS.total_allocations), icon: Zap, colour: 'text-primary' },
              { label: 'Deliveries Confirmed', value: formatNumber(DEMO_IMPACT_STATS.total_deliveries_confirmed), icon: TrendingUp, colour: 'text-amber-600' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center">
                <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.colour}`} />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            ⚠️ Synthetic demonstration data — not real-world figures
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </div>
      </section>

      {/* ═══ THE PROBLEM ═══ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm text-red-700 mb-6">
              <AlertTriangle className="h-3.5 w-3.5" />
              The Problem
            </div>
            <h2 className="text-4xl font-bold mb-4">Aid Is Often Distributed Inefficiently</h2>
            <p className="text-lg text-muted-foreground">
              During floods and disasters, some communities receive duplicate assistance
              while others receive nothing. Without coordination, good intentions lead to wasted resources.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: 'Duplicate Deliveries',
                description: 'Multiple organisations deliver the same items to the same community simultaneously.',
                icon: '📦',
              },
              {
                title: 'Invisible Shortages',
                description: 'Some areas receive no assistance because their needs are not visible to donors.',
                icon: '👁️',
              },
              {
                title: 'Unverified Requests',
                description: 'Without verification, resources can be allocated to invalid or outdated requests.',
                icon: '❓',
              },
            ].map((problem) => (
              <Card key={problem.title} className="border-red-100">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl mb-4">{problem.icon}</div>
                  <h3 className="font-semibold mb-2">{problem.title}</h3>
                  <p className="text-sm text-muted-foreground">{problem.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How ReliefGrid Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A transparent, verifiable process from community request to confirmed delivery.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {[
              {
                step: '01',
                title: 'Community Representatives Submit Requests',
                description:
                  'Community members submit verified resource requests with household counts, priority levels and approximate locations.',
                icon: ClipboardIcon,
                colour: 'bg-blue-50 text-blue-600 border-blue-200',
              },
              {
                step: '02',
                title: 'Coordinators Verify and Approve',
                description:
                  'Trained coordinators review and verify requests, ensuring accuracy before they enter the allocation system.',
                icon: CheckIcon,
                colour: 'bg-emerald-50 text-emerald-600 border-emerald-200',
              },
              {
                step: '03',
                title: 'Intelligent Matching Engine',
                description:
                  'Our transparent weighted algorithm matches verified requests with available donations based on category, location and urgency.',
                icon: ZapIcon,
                colour: 'bg-purple-50 text-purple-600 border-purple-200',
              },
              {
                step: '04',
                title: 'Volunteers Confirm Delivery',
                description:
                  'Assigned volunteers complete deliveries and confirm receipt. Impact statistics update in real time.',
                icon: TruckIcon,
                colour: 'bg-amber-50 text-amber-600 border-amber-200',
              },
            ].map((item, index) => (
              <div key={item.step} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${item.colour}`}>
                    <span className="text-sm font-bold">{item.step}</span>
                  </div>
                  {index < 3 && (
                    <div className="w-px flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8 last:pb-0">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ KEY FEATURES ═══ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Built for Real-World Coordination</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Zap,
                title: 'Intelligent Matching',
                description: 'Transparent weighted scoring considers urgency, geography, coverage and waiting time.',
                colour: 'text-purple-600',
              },
              {
                icon: Map,
                title: 'Resource Gap Radar',
                description: 'Interactive map showing regional shortages, available resources and allocation status.',
                colour: 'text-teal-600',
              },
              {
                icon: Globe,
                title: 'Offline-First PWA',
                description: 'Works in low-bandwidth environments. Draft requests saved locally, synced when connected.',
                colour: 'text-blue-600',
              },
              {
                icon: ShieldCheck,
                title: 'Role-Based Security',
                description: 'Server-enforced permissions with row-level security. No privilege escalation possible.',
                colour: 'text-emerald-600',
              },
              {
                icon: Users,
                title: 'Multi-Role Platform',
                description: 'Donors, community reps, volunteers and coordinators each have purpose-built interfaces.',
                colour: 'text-orange-600',
              },
              {
                icon: TrendingUp,
                title: 'Measurable Impact',
                description: 'Track verified metrics: households assisted, delivery completion rates, shortage trends.',
                colour: 'text-amber-600',
              },
            ].map((feature) => (
              <Card key={feature.title} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <feature.icon className={`h-8 w-8 mb-3 ${feature.colour}`} />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ IMPACT DASHBOARD PREVIEW ═══ */}
      <section id="impact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Impact Dashboard Preview</h2>
            <p className="text-muted-foreground">Synthetic demonstration data</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            {[
              { label: 'Verified Requests', value: DEMO_IMPACT_STATS.total_verified_requests, suffix: '' },
              { label: 'Fulfilment Rate', value: DEMO_IMPACT_STATS.donation_utilisation_rate, suffix: '%' },
              { label: 'Avg Allocation Time', value: `${DEMO_IMPACT_STATS.avg_verification_to_allocation_hours}h`, suffix: '' },
              { label: 'Duplicate Allocations\nPrevented', value: DEMO_IMPACT_STATS.prevented_duplicate_allocations, suffix: '' },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-border bg-card p-5 text-center">
                <div className="text-3xl font-bold text-primary mb-1">
                  {kpi.value}{kpi.suffix}
                </div>
                <div className="text-xs text-muted-foreground whitespace-pre-line">{kpi.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link href="/demo">
                <Activity className="h-4 w-4" />
                Explore the Full Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ ROLES ═══ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Who Uses ReliefGrid?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                role: 'Donors',
                icon: '❤️',
                description: 'Offer resources and see exactly where they go. Confirm allocations and track delivery.',
                action: 'Register as Donor',
                href: '/auth/signup?role=donor',
              },
              {
                role: 'Community Reps',
                icon: '🏘️',
                description: 'Submit and track resource requests on behalf of your community. Confirm receipt.',
                action: 'Register as Rep',
                href: '/auth/signup?role=community_rep',
              },
              {
                role: 'Volunteers',
                icon: '🚐',
                description: 'Browse available delivery assignments. Update pickup and delivery status.',
                action: 'Register as Volunteer',
                href: '/auth/signup?role=volunteer',
              },
              {
                role: 'Coordinators',
                icon: '📋',
                description: 'Verify requests, approve allocations, assign volunteers and resolve conflicts.',
                action: 'Apply to Coordinate',
                href: '/auth/signup?role=coordinator',
              },
            ].map((user) => (
              <Card key={user.role} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl mb-3">{user.icon}</div>
                  <h3 className="font-semibold mb-2">{user.role}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{user.description}</p>
                  <Button size="sm" variant="outline" className="w-full" asChild>
                    <Link href={user.href}>{user.action}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Is ReliefGrid an official emergency service?',
                a: 'No. ReliefGrid is a coordination platform that connects donors, community representatives and volunteers. It does not replace official emergency response authorities. In an emergency, always contact local emergency services first.',
              },
              {
                q: 'How is my location data handled?',
                a: 'Community locations are stored at district level only. No private residential addresses are shared with public users. Location data is used solely to calculate geographic proximity for resource matching.',
              },
              {
                q: 'What happens to unverified requests?',
                a: 'Unverified requests cannot receive automatic resource allocations. They are reviewed by trained coordinators before entering the matching system. This prevents misuse and ensures resource accuracy.',
              },
              {
                q: 'Can I use the app offline?',
                a: 'Yes. ReliefGrid is a Progressive Web App that works offline. You can save request drafts locally. They synchronise automatically when connectivity returns. Final allocations require an online connection.',
              },
              {
                q: 'What languages are supported?',
                a: 'ReliefGrid supports English, Sinhala and Tamil. Use the language selector in the header to switch. Translation files are human-readable and open for community contributions.',
              },
              {
                q: 'What is the matching algorithm?',
                a: "The matching engine uses a transparent weighted scoring model — not machine learning. Scores are based on urgency (30%), resource coverage (25%), geographic proximity (20%), waiting time (15%) and delivery feasibility (10%). Every recommendation shows a full explanation.",
              },
            ].map((item) => (
              <details key={item.q} className="group rounded-xl border border-border bg-card p-5">
                <summary className="flex cursor-pointer items-center justify-between font-medium list-none">
                  {item.q}
                  <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRIVACY ═══ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ShieldCheck className="h-12 w-12 text-teal-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Privacy & Safety</h2>
          <p className="text-muted-foreground mb-6">
            ReliefGrid is designed with data minimisation principles. We collect only information
            necessary for resource coordination. Exact addresses of vulnerable individuals are never
            shared publicly. All data handling complies with our privacy policy.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link href="/privacy">Privacy Policy</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/terms">Terms of Use</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-20 gradient-brand text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-xl mx-auto">
            Explore the live demo without an account, or register to start coordinating relief.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="xl" className="bg-white !text-black hover:bg-white/90" asChild>
              <Link href="/demo">
                <Zap className="h-5 w-5" />
                Explore Live Demo
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/auth/signup">
                <ArrowRight className="h-5 w-5" />
                Get Started Free
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
                  <Activity className="h-3.5 w-3.5 text-primary-foreground" />
                </div>
                <span className="font-bold text-primary">ReliefGrid</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting community needs with available resources.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {/* AWS Amplify Hackathon 2026/27 — #social-good */}
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/demo" className="hover:text-foreground transition-colors">Live Demo</Link></li>
                <li><Link href="/#how-it-works" className="hover:text-foreground transition-colors">How It Works</Link></li>
                <li><Link href="/auth/signup" className="hover:text-foreground transition-colors">Get Started</Link></li>
                <li><Link href="/map" className="hover:text-foreground transition-colors">Resource Map</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms of Use</Link></li>
                <li><Link href="/security" className="hover:text-foreground transition-colors">Security</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm">Project</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://github.com/reliefgrid/reliefgrid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </li>
                <li><Link href="/docs/architecture" className="hover:text-foreground transition-colors">Architecture</Link></li>
                <li><Link href="/docs/cost-analysis" className="hover:text-foreground transition-colors">Cost Analysis</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2026 ReliefGrid. Open-source under MIT licence.</p>
            <p>Built with AWS Amplify Gen 3, Next.js 16, TypeScript</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Icon helpers
function ClipboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="1" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function ZapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function TruckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  )
}

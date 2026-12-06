'use client'

import React from 'react'
import {
  ClipboardList,
  Heart,
  Zap,
  CheckCircle2,
  TrendingUp,
  Users,
  AlertTriangle,
  Clock,
  ArrowRight,
  Activity,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from 'recharts'
import {
  DEMO_IMPACT_STATS,
  DEMO_REQUESTS,
  DEMO_DONATIONS,
  DEMO_REGIONAL_SHORTAGES,
} from '@/lib/demo-data'
import { RESOURCE_CATEGORIES, PRIORITY_LEVELS, REQUEST_STATUSES } from '@/lib/constants'
import { formatRelativeTime, formatNumber, calculatePercentage } from '@/lib/utils'
import Link from 'next/link'

const MOCK_TREND_DATA = [
  { date: 'Nov 28', requests: 4, allocations: 2, deliveries: 1 },
  { date: 'Nov 29', requests: 6, allocations: 4, deliveries: 2 },
  { date: 'Nov 30', requests: 5, allocations: 5, deliveries: 3 },
  { date: 'Dec 1', requests: 8, allocations: 6, deliveries: 4 },
  { date: 'Dec 2', requests: 7, allocations: 5, deliveries: 5 },
  { date: 'Dec 3', requests: 10, allocations: 8, deliveries: 6 },
  { date: 'Dec 4', requests: 9, allocations: 7, deliveries: 7 },
  { date: 'Dec 5', requests: 12, allocations: 10, deliveries: 8 },
  { date: 'Dec 6', requests: 15, allocations: 12, deliveries: 9 },
]

const CATEGORY_SHORTAGE_DATA = DEMO_REGIONAL_SHORTAGES.slice(0, 5).map((s) => ({
  name: RESOURCE_CATEGORIES.find((c) => c.value === s.category)?.label || s.category,
  shortage: s.shortage,
  allocated: s.total_allocated,
  district: s.district,
}))

export default function DashboardPage() {
  const stats = DEMO_IMPACT_STATS
  const kpis = [
    {
      title: 'Active Requests',
      value: DEMO_REQUESTS.filter((r) =>
        ['submitted', 'under_review', 'verified', 'partially_fulfilled'].includes(r.status)
      ).length,
      icon: ClipboardList,
      colour: 'text-blue-600',
      bg: 'bg-blue-50',
      trend: '+3 this week',
      href: '/requests',
    },
    {
      title: 'Available Donations',
      value: DEMO_DONATIONS.filter((d) =>
        ['available', 'partially_reserved'].includes(d.status)
      ).length,
      icon: Heart,
      colour: 'text-rose-600',
      bg: 'bg-rose-50',
      trend: '+2 today',
      href: '/donations',
    },
    {
      title: 'Households Assisted',
      value: formatNumber(stats.households_assisted),
      icon: Users,
      colour: 'text-teal-600',
      bg: 'bg-teal-50',
      trend: 'Est. coverage',
      href: '/requests',
    },
    {
      title: 'Delivery Success',
      value: `${stats.volunteer_completion_rate}%`,
      icon: CheckCircle2,
      colour: 'text-emerald-600',
      bg: 'bg-emerald-50',
      trend: 'Last 30 days',
      href: '/volunteers',
    },
    {
      title: 'Outstanding Shortages',
      value: stats.outstanding_shortages,
      icon: AlertTriangle,
      colour: 'text-amber-600',
      bg: 'bg-amber-50',
      trend: 'Need resources',
      href: '/map',
    },
    {
      title: 'Avg Allocation Time',
      value: `${stats.avg_verification_to_allocation_hours}h`,
      icon: Clock,
      colour: 'text-purple-600',
      bg: 'bg-purple-50',
      trend: 'Verification → allocation',
      href: '/matching',
    },
  ]

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <Link key={kpi.title} href={kpi.href}>
            <Card className="hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
              <CardContent className="p-4">
                <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${kpi.bg} mb-3`}>
                  <kpi.icon className={`h-5 w-5 ${kpi.colour}`} />
                </div>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="text-xs font-medium text-foreground mt-0.5">{kpi.title}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{kpi.trend}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Activity trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Activity Trend (Synthetic Demo Data)</CardTitle>
            <CardDescription>Requests, allocations and deliveries over the past 9 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={MOCK_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid hsl(var(--border))',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="requests" stroke="#3b82f6" fill="#eff6ff" strokeWidth={2} name="Requests" />
                <Area type="monotone" dataKey="allocations" stroke="#0d9488" fill="#f0fdfa" strokeWidth={2} name="Allocations" />
                <Area type="monotone" dataKey="deliveries" stroke="#f59e0b" fill="#fffbeb" strokeWidth={2} name="Deliveries" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category shortages */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Resource Shortages by Category</CardTitle>
            <CardDescription>Outstanding vs allocated quantities (synthetic)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={CATEGORY_SHORTAGE_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={90} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid hsl(var(--border))',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="shortage" name="Shortage" fill="#f87171" radius={[0, 4, 4, 0]} />
                <Bar dataKey="allocated" name="Allocated" fill="#4ade80" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Priority requests */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-sm">Priority Requests</CardTitle>
              <CardDescription>Verified requests awaiting allocation</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/requests">
                View all <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {DEMO_REQUESTS.filter((r) =>
                ['verified', 'partially_fulfilled'].includes(r.status)
              ).slice(0, 4).map((req) => {
                const priorityConf = PRIORITY_LEVELS.find((p) => p.value === req.priority)
                const statusConf = REQUEST_STATUSES.find((s) => s.value === req.status)
                const totalItems = req.items.reduce((sum, i) => sum + i.quantity_requested, 0)
                const allocatedItems = req.items.reduce((sum, i) => sum + i.quantity_allocated, 0)
                const pct = calculatePercentage(allocatedItems, totalItems)

                return (
                  <div key={req.id} className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium truncate">{req.title}</span>
                        <span className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded-full ${priorityConf?.colour}`}>
                          {req.priority}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{req.district}</span>
                        <span>·</span>
                        <span>{req.household_count} households</span>
                        <span>·</span>
                        <span>{formatRelativeTime(req.updated_at)}</span>
                      </div>
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Allocation progress</span>
                          <span className="font-medium">{pct}%</span>
                        </div>
                        <Progress
                          value={pct}
                          className="h-1.5"
                          indicatorClassName={pct === 100 ? 'bg-emerald-500' : pct > 50 ? 'bg-teal-500' : 'bg-primary'}
                        />
                      </div>
                    </div>
                    <Badge className={statusConf?.colour}>{statusConf?.label}</Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Impact metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Impact Metrics</CardTitle>
            <CardDescription>Calculated from demonstration data — clearly synthetic</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  label: 'Donation Utilisation Rate',
                  value: stats.donation_utilisation_rate,
                  suffix: '%',
                  colour: 'bg-teal-500',
                },
                {
                  label: 'Volunteer Delivery Completion',
                  value: stats.volunteer_completion_rate,
                  suffix: '%',
                  colour: 'bg-blue-500',
                },
                {
                  label: 'Requests Fulfilled',
                  value: calculatePercentage(stats.total_fulfilled_requests, stats.total_verified_requests),
                  suffix: '%',
                  colour: 'bg-emerald-500',
                },
              ].map((metric) => (
                <div key={metric.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-muted-foreground">{metric.label}</span>
                    <span className="font-semibold">{metric.value}{metric.suffix}</span>
                  </div>
                  <Progress
                    value={metric.value}
                    className="h-2"
                    indicatorClassName={metric.colour}
                  />
                </div>
              ))}

              <div className="pt-2 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-muted/50 p-3 text-center">
                  <div className="text-xl font-bold text-primary">{stats.avg_verification_to_allocation_hours}h</div>
                  <div className="text-xs text-muted-foreground">Avg. verification to allocation</div>
                </div>
                <div className="rounded-lg bg-muted/50 p-3 text-center">
                  <div className="text-xl font-bold text-primary">{stats.prevented_duplicate_allocations}</div>
                  <div className="text-xs text-muted-foreground">Duplicate allocations prevented</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

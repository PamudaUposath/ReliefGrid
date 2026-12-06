'use client'

import React, { useState } from 'react'
import {
  Shield, Users, Building2, FileText, AlertTriangle, Activity,
  CheckCircle2, Clock, Settings, Eye, TrendingUp,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { DEMO_USERS } from '@/lib/demo-data'
import { DEMO_IMPACT_STATS } from '@/lib/demo-data'
import { formatDateTime } from '@/lib/utils'
import type { UserRole } from '@/types'

const ROLE_COLOURS: Record<UserRole, string> = {
  public: 'bg-slate-100 text-slate-700',
  donor: 'bg-blue-100 text-blue-700',
  community_rep: 'bg-teal-100 text-teal-700',
  volunteer: 'bg-emerald-100 text-emerald-700',
  coordinator: 'bg-purple-100 text-purple-700',
  admin: 'bg-red-100 text-red-700',
}

const MOCK_AUDIT_LOGS = [
  { id: '1', entity_type: 'resource_request', entity_id: 'RG26-FLOOD01', action: 'verified', performed_by: 'Priya Mendis', performed_at: '2026-12-04T14:00:00Z' },
  { id: '2', entity_type: 'allocation', entity_id: 'RG26-ALLOC001', action: 'approved', performed_by: 'Priya Mendis', performed_at: '2026-12-05T14:00:00Z' },
  { id: '3', entity_type: 'donation_offer', entity_id: 'RG26-DON001', action: 'created', performed_by: 'Suresh Perera', performed_at: '2026-12-05T10:00:00Z' },
  { id: '4', entity_type: 'delivery_assignment', entity_id: 'RG26-DEL001', action: 'assigned', performed_by: 'Priya Mendis', performed_at: '2026-12-05T15:00:00Z' },
  { id: '5', entity_type: 'resource_request', entity_id: 'RG26-MED001', action: 'submitted', performed_by: 'Kamala Fernando', performed_at: '2026-12-01T16:00:00Z' },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50">
          <Shield className="h-5 w-5 text-red-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Administration</h1>
          <p className="text-sm text-muted-foreground">User management, audit logs and system settings.</p>
        </div>
      </div>

      {/* Security notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Admin area.</span> All actions in this section are logged.
          Row-level security policies are enforced at the database level regardless of UI controls.
          Users cannot assign themselves privileged roles.
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Registered Users', value: DEMO_USERS.length, icon: Users, colour: 'text-blue-600 bg-blue-50' },
          { label: 'Active Sessions', value: 2, icon: Activity, colour: 'text-green-600 bg-green-50' },
          { label: 'Audit Events (24h)', value: MOCK_AUDIT_LOGS.length, icon: FileText, colour: 'text-purple-600 bg-purple-50' },
          { label: 'Platform Uptime', value: '99.9%', icon: TrendingUp, colour: 'text-teal-600 bg-teal-50' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${stat.colour} mb-2`}>
                <stat.icon className="h-4 w-4" />
              </div>
              <div className="text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Platform Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: 'API Health', status: 'ok', link: '/api/health' },
                  { label: 'Authentication', status: 'ok', link: null },
                  { label: 'Database Connectivity', status: 'demo', link: null },
                  { label: 'RLS Policies', status: 'ok', link: null },
                  { label: 'Service Worker', status: 'ok', link: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <div className="flex items-center gap-2">
                      {item.status === 'ok' ? (
                        <span className="flex items-center gap-1 text-emerald-600 text-xs">
                          <CheckCircle2 className="h-3.5 w-3.5" /> OK
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-amber-600 text-xs">
                          <Clock className="h-3.5 w-3.5" /> Demo mode
                        </span>
                      )}
                      {item.link && (
                        <Button size="sm" variant="ghost" className="h-6 px-2 text-xs" asChild>
                          <a href={item.link} target="_blank" rel="noopener noreferrer">
                            <Eye className="h-3 w-3" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Impact Summary</CardTitle>
                <CardDescription>Synthetic demo figures</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                {Object.entries(DEMO_IMPACT_STATS).slice(0, 6).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-muted-foreground capitalize">{key.replace(/_/g, ' ')}</span>
                    <span className="font-medium">{typeof value === 'number' ? value : value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users */}
        <TabsContent value="users" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm">Demo Users</CardTitle>
              <Button size="sm" variant="outline" disabled>
                <Users className="h-3.5 w-3.5" />
                Invite User
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DEMO_USERS.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
                        {user.full_name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{user.full_name}</div>
                        <div className="text-xs text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {user.district && (
                        <span className="text-xs text-muted-foreground hidden md:block">{user.district}</span>
                      )}
                      <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${ROLE_COLOURS[user.role]}`}>
                        {user.role.replace('_', ' ')}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${user.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                Demo environment — these are synthetic user profiles
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audit Log */}
        <TabsContent value="audit" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Recent Audit Events</CardTitle>
              <CardDescription>All sensitive operations are recorded</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {MOCK_AUDIT_LOGS.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 p-2.5 rounded-lg border border-border text-xs">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted">
                      <FileText className="h-3 w-3 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium capitalize">{log.action}</span>
                        <span className="text-muted-foreground capitalize">
                          {log.entity_type.replace('_', ' ')}
                        </span>
                        <code className="text-[10px] bg-muted px-1 rounded">{log.entity_id}</code>
                      </div>
                      <div className="text-muted-foreground mt-0.5">
                        By {log.performed_by} · {formatDateTime(log.performed_at)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings */}
        <TabsContent value="settings" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Application Settings
              </CardTitle>
              <CardDescription>
                Global configuration for the ReliefGrid platform
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Matching Engine Weights', description: 'Configure urgency, coverage and proximity weights', action: 'Configure' },
                { label: 'Demo Mode', description: 'Control whether demo data is visible to public users', action: 'Toggle' },
                { label: 'Resource Categories', description: 'Manage available resource category types', action: 'Edit' },
                { label: 'District Configuration', description: 'Manage supported districts and coordinates', action: 'Edit' },
              ].map((setting) => (
                <div key={setting.label} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <div className="font-medium text-sm">{setting.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{setting.description}</div>
                  </div>
                  <Button size="sm" variant="outline" disabled>
                    {setting.action}
                  </Button>
                </div>
              ))}
              <p className="text-xs text-muted-foreground">
                Full settings configuration requires a connected backend.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

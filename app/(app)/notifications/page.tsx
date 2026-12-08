'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bell, CheckCircle2, AlertTriangle, Package } from 'lucide-react'

const SAMPLE_NOTIFICATIONS = [
  {
    id: '1',
    title: 'New high-priority request matched',
    description: 'Clean drinking water (500L) in Kalutara South was matched with Donation #D-104.',
    time: '10 minutes ago',
    type: 'match',
  },
  {
    id: '2',
    title: 'Delivery confirmed',
    description: 'Volunteer team Alpha confirmed delivery of 40 hygiene kits to Ratnapura.',
    time: '1 hour ago',
    type: 'success',
  },
  {
    id: '3',
    title: 'Urgent shortage alert',
    description: 'Medical first-aid kits needed in Galle District within 12 hours.',
    time: '3 hours ago',
    type: 'alert',
  },
]

export default function NotificationsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Bell className="h-6 w-6 text-teal-600" />
          Notifications
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time updates on resource matches, deliveries, and urgent community alerts.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
          <CardDescription>Showing latest coordination events</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {SAMPLE_NOTIFICATIONS.map((item) => (
            <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-3">
              {item.type === 'match' && <Package className="h-5 w-5 text-teal-600 mt-0.5 shrink-0" />}
              {item.type === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />}
              {item.type === 'alert' && <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{item.title}</p>
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {item.time}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

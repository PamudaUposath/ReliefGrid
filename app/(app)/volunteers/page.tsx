'use client'

import React, { useState } from 'react'
import {
  Truck, CheckCircle2, Clock, MapPin, Package, User, AlertTriangle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { DEMO_DELIVERIES, DEMO_ALLOCATIONS, DEMO_REQUESTS, DEMO_DONATIONS } from '@/lib/demo-data'
import { DELIVERY_STATUSES } from '@/lib/constants'
import { formatDate, formatDateTime } from '@/lib/utils'
import type { DeliveryStatus } from '@/types'

const STATUS_STEPS: DeliveryStatus[] = [
  'pending_assignment', 'assigned', 'pickup_scheduled', 'collected',
  'in_transit', 'delivered', 'confirmed', 'failed',
]

export default function VolunteersPage() {
  const [activeTab, setActiveTab] = useState('assignments')
  const [updatedStatuses, setUpdatedStatuses] = useState<Record<string, DeliveryStatus>>({})

  const getStatus = (deliveryId: string, currentStatus: DeliveryStatus): DeliveryStatus =>
    updatedStatuses[deliveryId] || currentStatus

  const advanceStatus = (deliveryId: string, currentStatus: DeliveryStatus) => {
    const idx = STATUS_STEPS.indexOf(currentStatus as DeliveryStatus)
    if (idx >= 0 && idx < STATUS_STEPS.length - 1) {
      setUpdatedStatuses((prev) => ({ ...prev, [deliveryId]: STATUS_STEPS[idx + 1] }))
    }
  }

  const getStatusConf = (status: DeliveryStatus) =>
    DELIVERY_STATUSES.find((s) => s.value === status)

  const getStepIndex = (status: DeliveryStatus) => STATUS_STEPS.indexOf(status)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Truck className="h-6 w-6 text-emerald-600" />
          Volunteer Management
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Browse assignments, update delivery status and confirm receipts.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Assignments', value: DEMO_DELIVERIES.filter((d) => !['confirmed', 'failed'].includes(getStatus(d.id, d.status))).length, icon: Truck, colour: 'text-blue-600 bg-blue-50' },
          { label: 'In Transit', value: DEMO_DELIVERIES.filter((d) => getStatus(d.id, d.status) === 'in_transit').length, icon: Package, colour: 'text-orange-600 bg-orange-50' },
          { label: 'Confirmed', value: DEMO_DELIVERIES.filter((d) => getStatus(d.id, d.status) === 'confirmed').length, icon: CheckCircle2, colour: 'text-emerald-600 bg-emerald-50' },
          { label: 'Pending Assignment', value: DEMO_DELIVERIES.filter((d) => getStatus(d.id, d.status) === 'pending_assignment').length, icon: Clock, colour: 'text-amber-600 bg-amber-50' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${stat.colour} mb-2`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="assignments">My Assignments</TabsTrigger>
          <TabsTrigger value="available">Available Assignments</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Active assignments */}
        <TabsContent value="assignments" className="mt-4 space-y-4">
          {DEMO_DELIVERIES.map((delivery) => {
            const status = getStatus(delivery.id, delivery.status)
            const statusConf = getStatusConf(status)
            const stepIdx = getStepIndex(status)
            const allocation = DEMO_ALLOCATIONS.find((a) => a.id === delivery.allocation_id)
            const request = DEMO_REQUESTS.find((r) => r.id === allocation?.request_id)
            const donation = DEMO_DONATIONS.find((d) => d.id === allocation?.donation_id)
            const isComplete = status === 'confirmed' || status === 'failed'

            return (
              <Card key={delivery.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-sm flex items-center gap-2">
                        <code className="text-xs font-normal text-muted-foreground">{delivery.reference}</code>
                        <Badge className={statusConf?.colour}>{statusConf?.label}</Badge>
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {request?.title || 'Resource Delivery'}
                      </CardDescription>
                    </div>
                    {!isComplete && (
                      <Button
                        size="sm"
                        variant="success"
                        onClick={() => advanceStatus(delivery.id, status)}
                        disabled={(status as string) === 'confirmed'}
                      >
                        {status === 'in_transit' ? (
                          <><CheckCircle2 className="h-3.5 w-3.5" /> Mark Delivered</>
                        ) : status === 'delivered' ? (
                          <><CheckCircle2 className="h-3.5 w-3.5" /> Confirm Receipt</>
                        ) : (
                          <>Advance Status</>
                        )}
                      </Button>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress tracker */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      {STATUS_STEPS.slice(0, 7).map((s, i) => {
                        const isCompleted = i <= stepIdx
                        const isCurrent = i === stepIdx
                        return (
                          <div key={s} className="flex flex-col items-center flex-1">
                            <div className={`h-2 w-2 rounded-full mb-1 ${
                              isCurrent ? 'bg-primary scale-150' :
                              isCompleted ? 'bg-emerald-500' : 'bg-muted-foreground/30'
                            }`} />
                            <span className="text-[9px] text-muted-foreground text-center hidden md:block leading-tight max-w-[50px]">
                              {s.replace('_', ' ')}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                    <div className="relative h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className="absolute left-0 top-0 h-full bg-primary transition-all"
                        style={{ width: `${(stepIdx / (STATUS_STEPS.length - 1)) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground">Pickup</div>
                        <div className="font-medium">{delivery.pickup_address || 'Confirm with coordinator'}</div>
                        {delivery.scheduled_pickup && (
                          <div className="text-xs text-muted-foreground">{formatDateTime(delivery.scheduled_pickup)}</div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground">Delivery</div>
                        <div className="font-medium">{delivery.delivery_address || 'Confirm with coordinator'}</div>
                        {delivery.scheduled_delivery && (
                          <div className="text-xs text-muted-foreground">{formatDateTime(delivery.scheduled_delivery)}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Event history */}
                  {delivery.events.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Event Log</p>
                      <div className="space-y-1.5">
                        {delivery.events.map((evt) => (
                          <div key={evt.id} className="flex items-center gap-2 text-xs">
                            <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                            <span className="capitalize">{evt.status.replace('_', ' ')}</span>
                            <span className="text-muted-foreground">— {formatDateTime(evt.recorded_at)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>

        {/* Available assignments */}
        <TabsContent value="available" className="mt-4">
          <Card>
            <CardContent className="py-16 text-center">
              <Truck className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-30" />
              <h3 className="font-medium mb-1">No unassigned deliveries</h3>
              <p className="text-sm text-muted-foreground">
                All current deliveries have been assigned. Check back when new allocations are approved.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History */}
        <TabsContent value="history" className="mt-4">
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertTriangle className="h-4 w-4" />
              Delivery history will appear here once deliveries are confirmed.
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

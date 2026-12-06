'use client'

import React from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft, MapPin, Users, Calendar, CheckCircle2, Clock,
  ClipboardList, Zap, Package, AlertTriangle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { DEMO_REQUESTS, DEMO_ALLOCATIONS } from '@/lib/demo-data'
import { RESOURCE_CATEGORIES, PRIORITY_LEVELS, REQUEST_STATUSES } from '@/lib/constants'
import { formatDate, formatDateTime, calculatePercentage } from '@/lib/utils'

export default function RequestDetailPage({ params }: { params: { id: string } }) {
  const request = DEMO_REQUESTS.find((r) => r.id === params.id)
  if (!request) notFound()

  const allocations = DEMO_ALLOCATIONS.filter((a) => a.request_id === request.id)
  const priorityConf = PRIORITY_LEVELS.find((p) => p.value === request.priority)
  const statusConf = REQUEST_STATUSES.find((s) => s.value === request.status)

  const totalQty = request.items.reduce((sum, i) => sum + i.quantity_requested, 0)
  const allocatedQty = request.items.reduce((sum, i) => sum + i.quantity_allocated, 0)
  const deliveredQty = request.items.reduce((sum, i) => sum + i.quantity_delivered, 0)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/requests"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <code className="text-xs text-muted-foreground">{request.reference}</code>
            <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full ${priorityConf?.colour}`}>
              {request.priority}
            </span>
            <Badge className={statusConf?.colour}>{statusConf?.label}</Badge>
            {request.status === 'verified' && (
              <span className="flex items-center gap-1 text-xs text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" /> Verified
              </span>
            )}
          </div>
          <h1 className="text-xl font-bold leading-tight">{request.title}</h1>
        </div>
      </div>

      {/* Key details */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: MapPin, label: 'District', value: request.district },
          { icon: Users, label: 'Households', value: `${request.household_count}` },
          { icon: Clock, label: 'Submitted', value: formatDate(request.created_at) },
          { icon: Calendar, label: 'Required By', value: request.required_date ? formatDate(request.required_date) : '—' },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="p-3 flex items-center gap-2">
              <item.icon className="h-4 w-4 text-muted-foreground shrink-0" />
              <div>
                <div className="text-[10px] text-muted-foreground">{item.label}</div>
                <div className="text-sm font-medium">{item.value}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Description */}
      {request.description && (
        <Card>
          <CardContent className="p-4">
            <p className="text-sm">{request.description}</p>
          </CardContent>
        </Card>
      )}

      {/* Verification */}
      {request.verified_at && (
        <Card className="border-emerald-200 bg-emerald-50/50">
          <CardContent className="p-4 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-emerald-800">Verified</p>
              <p className="text-xs text-emerald-700 mt-0.5">
                Verified on {formatDateTime(request.verified_at)}
                {request.verification_notes && ` — ${request.verification_notes}`}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Resource items */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Package className="h-4 w-4" />
            Resource Items
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {request.items.map((item) => {
            const cat = RESOURCE_CATEGORIES.find((c) => c.value === item.category)
            const allocPct = calculatePercentage(item.quantity_allocated, item.quantity_requested)
            const delivPct = calculatePercentage(item.quantity_delivered, item.quantity_requested)

            return (
              <div key={item.id} className="p-4 rounded-xl border border-border">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{cat?.icon}</span>
                      <span className="font-medium text-sm">{cat?.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold">{item.quantity_requested}</div>
                    <div className="text-xs text-muted-foreground">{item.unit}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Allocated: {item.quantity_allocated} / {item.quantity_requested}</span>
                      <span>{allocPct}%</span>
                    </div>
                    <Progress value={allocPct} className="h-1.5" indicatorClassName="bg-teal-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Delivered: {item.quantity_delivered} / {item.quantity_requested}</span>
                      <span>{delivPct}%</span>
                    </div>
                    <Progress value={delivPct} className="h-1.5" indicatorClassName="bg-emerald-500" />
                  </div>
                </div>
              </div>
            )
          })}

          {/* Summary */}
          <div className="rounded-lg bg-muted/50 p-3 text-sm grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="font-bold">{totalQty}</div>
              <div className="text-xs text-muted-foreground">Total requested</div>
            </div>
            <div>
              <div className="font-bold text-teal-600">{allocatedQty}</div>
              <div className="text-xs text-muted-foreground">Allocated</div>
            </div>
            <div>
              <div className="font-bold text-emerald-600">{deliveredQty}</div>
              <div className="text-xs text-muted-foreground">Delivered</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Allocations */}
      {allocations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Zap className="h-4 w-4 text-purple-600" />
              Allocations ({allocations.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {allocations.map((alloc) => (
              <div key={alloc.id} className="flex items-center justify-between p-3 rounded-lg border border-border text-sm">
                <div>
                  <code className="text-xs text-muted-foreground">{alloc.reference}</code>
                  <div className="mt-0.5">
                    {alloc.quantity} {alloc.unit} from donation {alloc.donation_reference}
                  </div>
                </div>
                <Badge className={alloc.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}>
                  {alloc.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        {request.status === 'submitted' && (
          <Button variant="teal">
            <CheckCircle2 className="h-4 w-4" />
            Verify Request
          </Button>
        )}
        {(request.status === 'verified' || request.status === 'partially_fulfilled') && (
          <Button asChild>
            <Link href="/matching">
              <Zap className="h-4 w-4" />
              Find Matching Donations
            </Link>
          </Button>
        )}
        <Button variant="outline" asChild>
          <Link href="/requests">
            <ArrowLeft className="h-4 w-4" />
            Back to Requests
          </Link>
        </Button>
      </div>
    </div>
  )
}

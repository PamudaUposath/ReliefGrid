'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Plus,
  Search,
  Filter,
  ClipboardList,
  ArrowUpDown,
  Eye,
  CheckCircle2,
  XCircle,
  MapPin,
  Users,
  Calendar,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { DEMO_REQUESTS } from '@/lib/demo-data'
import {
  RESOURCE_CATEGORIES,
  PRIORITY_LEVELS,
  REQUEST_STATUSES,
  SRI_LANKA_DISTRICTS,
} from '@/lib/constants'
import { formatDate, calculatePercentage, truncate } from '@/lib/utils'
import type { RequestStatus, Priority } from '@/types'

export default function RequestsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [districtFilter, setDistrictFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('updated_at_desc')

  const filtered = useMemo(() => {
    let result = [...DEMO_REQUESTS]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.community_name?.toLowerCase().includes(q) ||
          r.district.toLowerCase().includes(q) ||
          r.reference.toLowerCase().includes(q)
      )
    }

    if (statusFilter !== 'all') {
      result = result.filter((r) => r.status === statusFilter)
    }
    if (priorityFilter !== 'all') {
      result = result.filter((r) => r.priority === priorityFilter)
    }
    if (districtFilter !== 'all') {
      result = result.filter((r) => r.district === districtFilter)
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'updated_at_desc': return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        case 'updated_at_asc': return new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()
        case 'priority_desc': {
          const order = { critical: 4, high: 3, medium: 2, low: 1 }
          return (order[b.priority] ?? 0) - (order[a.priority] ?? 0)
        }
        case 'households_desc': return b.household_count - a.household_count
        default: return 0
      }
    })

    return result
  }, [search, statusFilter, priorityFilter, districtFilter, sortBy])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Resource Requests</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {DEMO_REQUESTS.length} requests in demo dataset
          </p>
        </div>
        <Button asChild>
          <Link href="/requests/new">
            <Plus className="h-4 w-4" />
            New Request
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search requests…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {REQUEST_STATUSES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                {PRIORITY_LEVELS.map((p) => (
                  <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={districtFilter} onValueChange={setDistrictFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="District" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts</SelectItem>
                {SRI_LANKA_DISTRICTS.map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[160px]">
                <ArrowUpDown className="h-3.5 w-3.5 mr-1" />
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="updated_at_desc">Newest First</SelectItem>
                <SelectItem value="updated_at_asc">Oldest First</SelectItem>
                <SelectItem value="priority_desc">Highest Priority</SelectItem>
                <SelectItem value="households_desc">Most Households</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results summary */}
      <div className="text-sm text-muted-foreground">
        Showing {filtered.length} of {DEMO_REQUESTS.length} requests
      </div>

      {/* Request list */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <ClipboardList className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-medium mb-1">No requests found</h3>
            <p className="text-sm text-muted-foreground">Try adjusting your filters.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((req) => {
            const priorityConf = PRIORITY_LEVELS.find((p) => p.value === req.priority)
            const statusConf = REQUEST_STATUSES.find((s) => s.value === req.status)
            const totalItems = req.items.reduce((sum, i) => sum + i.quantity_requested, 0)
            const allocatedItems = req.items.reduce((sum, i) => sum + i.quantity_allocated, 0)
            const deliveredItems = req.items.reduce((sum, i) => sum + i.quantity_delivered, 0)
            const allocPct = calculatePercentage(allocatedItems, totalItems)
            const delivPct = calculatePercentage(deliveredItems, totalItems)

            return (
              <Card key={req.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    {/* Left */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <code className="text-xs text-muted-foreground">{req.reference}</code>
                        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full ${priorityConf?.colour}`}>
                          {req.priority}
                        </span>
                        <Badge className={statusConf?.colour}>{statusConf?.label}</Badge>
                        {req.status === 'verified' && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        )}
                      </div>

                      <h3 className="font-semibold text-sm mb-1 truncate">{req.title}</h3>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {req.district}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {req.household_count} households
                        </span>
                        {req.required_date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Needed by {formatDate(req.required_date)}
                          </span>
                        )}
                      </div>

                      {req.description && (
                        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                          {req.description}
                        </p>
                      )}

                      {/* Item categories */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {req.items.map((item) => {
                          const cat = RESOURCE_CATEGORIES.find((c) => c.value === item.category)
                          return (
                            <span
                              key={item.id}
                              className="inline-flex items-center gap-1 text-[10px] rounded-full border border-border px-2 py-0.5"
                            >
                              {cat?.icon} {cat?.label}
                              <span className="text-muted-foreground">
                                {item.quantity_requested} {item.unit}
                              </span>
                            </span>
                          )
                        })}
                      </div>

                      {/* Progress bars */}
                      <div className="mt-3 space-y-1.5">
                        <div>
                          <div className="flex justify-between text-[10px] text-muted-foreground mb-0.5">
                            <span>Allocated</span>
                            <span>{allocPct}%</span>
                          </div>
                          <Progress value={allocPct} className="h-1" indicatorClassName="bg-teal-500" />
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] text-muted-foreground mb-0.5">
                            <span>Delivered</span>
                            <span>{delivPct}%</span>
                          </div>
                          <Progress value={delivPct} className="h-1" indicatorClassName="bg-emerald-500" />
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 items-end shrink-0">
                      <div className="text-[10px] text-muted-foreground">
                        Updated {formatDate(req.updated_at)}
                      </div>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/requests/${req.id}`}>
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </Link>
                      </Button>
                      {req.status === 'submitted' && (
                        <Button size="sm" variant="teal" asChild>
                          <Link href={`/requests/${req.id}/verify`}>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Verify
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

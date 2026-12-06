'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Plus, Search, Heart, Eye, MapPin, Calendar, Package, ArrowUpDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { DEMO_DONATIONS } from '@/lib/demo-data'
import {
  RESOURCE_CATEGORIES, DONATION_STATUSES, SRI_LANKA_DISTRICTS,
} from '@/lib/constants'
import { formatDate, calculatePercentage } from '@/lib/utils'

export default function DonationsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [districtFilter, setDistrictFilter] = useState('all')
  const [sortBy, setSortBy] = useState('updated_at_desc')

  const filtered = useMemo(() => {
    let result = [...DEMO_DONATIONS]
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (d) =>
          d.donor_name?.toLowerCase().includes(q) ||
          d.district.toLowerCase().includes(q) ||
          d.reference.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== 'all') result = result.filter((d) => d.status === statusFilter)
    if (districtFilter !== 'all') result = result.filter((d) => d.district === districtFilter)
    result.sort((a, b) =>
      sortBy === 'updated_at_asc'
        ? new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()
        : new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    )
    return result
  }, [search, statusFilter, districtFilter, sortBy])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Donation Offers</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {DEMO_DONATIONS.length} donations in demo dataset
          </p>
        </div>
        <Button asChild>
          <Link href="/donations/new">
            <Plus className="h-4 w-4" />
            New Donation
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 p-4 rounded-xl border border-border bg-card">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search donations…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {DONATION_STATUSES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={districtFilter} onValueChange={setDistrictFilter}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="District" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Districts</SelectItem>
            {SRI_LANKA_DISTRICTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[150px]">
            <ArrowUpDown className="h-3.5 w-3.5 mr-1" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="updated_at_desc">Newest First</SelectItem>
            <SelectItem value="updated_at_asc">Oldest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="text-sm text-muted-foreground">Showing {filtered.length} of {DEMO_DONATIONS.length} donations</div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-30" />
            <h3 className="font-medium mb-1">No donations found</h3>
            <p className="text-sm text-muted-foreground">Adjust your filters or add a new donation.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((don) => {
            const statusConf = DONATION_STATUSES.find((s) => s.value === don.status)
            const totalQty = don.items.reduce((sum, i) => sum + i.quantity_total, 0)
            const reservedQty = don.items.reduce((sum, i) => sum + i.quantity_reserved, 0)
            const deliveredQty = don.items.reduce((sum, i) => sum + i.quantity_delivered, 0)
            const reservedPct = calculatePercentage(reservedQty, totalQty)
            const deliveredPct = calculatePercentage(deliveredQty, totalQty)

            return (
              <Card key={don.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <code className="text-xs text-muted-foreground">{don.reference}</code>
                        <Badge className={statusConf?.colour}>{statusConf?.label}</Badge>
                      </div>

                      <h3 className="font-semibold text-sm mb-1">
                        Donation from {don.donor_name || 'Anonymous Donor'}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{don.district}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Available until {don.available_until ? formatDate(don.available_until) : 'Open-ended'}
                        </span>
                      </div>

                      {/* Item categories */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {don.items.map((item) => {
                          const cat = RESOURCE_CATEGORIES.find((c) => c.value === item.category)
                          const availQty = item.quantity_total - item.quantity_reserved
                          return (
                            <span key={item.id} className="inline-flex items-center gap-1 text-[10px] rounded-full border border-border px-2 py-0.5">
                              {cat?.icon} {cat?.label}
                              <span className="text-muted-foreground">{availQty}/{item.quantity_total} {item.unit} available</span>
                            </span>
                          )
                        })}
                      </div>

                      {/* Progress */}
                      <div className="mt-3 space-y-1.5">
                        <div>
                          <div className="flex justify-between text-[10px] text-muted-foreground mb-0.5">
                            <span>Reserved</span><span>{reservedPct}%</span>
                          </div>
                          <Progress value={reservedPct} className="h-1" indicatorClassName="bg-blue-500" />
                        </div>
                        <div>
                          <div className="flex justify-between text-[10px] text-muted-foreground mb-0.5">
                            <span>Delivered</span><span>{deliveredPct}%</span>
                          </div>
                          <Progress value={deliveredPct} className="h-1" indicatorClassName="bg-emerald-500" />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 items-end shrink-0">
                      <div className="text-[10px] text-muted-foreground">{formatDate(don.updated_at)}</div>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/donations/${don.id}`}><Eye className="h-3.5 w-3.5" />View</Link>
                      </Button>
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

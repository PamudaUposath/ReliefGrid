'use client'

import React, { useState, useMemo } from 'react'
import { Zap, Info, CheckCircle2, XCircle, ArrowRight, TrendingUp, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { DEMO_REQUESTS, DEMO_DONATIONS } from '@/lib/demo-data'
import { generateRecommendations } from '@/lib/matching-engine'
import { RESOURCE_CATEGORIES } from '@/lib/constants'
import { formatNumber } from '@/lib/utils'

export default function MatchingPage() {
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null)
  const [approvedMatches, setApprovedMatches] = useState<Set<string>>(new Set())
  const [rejectedMatches, setRejectedMatches] = useState<Set<string>>(new Set())

  const recommendations = useMemo(
    () => generateRecommendations(DEMO_REQUESTS, DEMO_DONATIONS),
    []
  )

  const activeRecs = recommendations.filter(
    (r) => !approvedMatches.has(r.id) && !rejectedMatches.has(r.id)
  )

  const handleApprove = (id: string) => {
    setApprovedMatches((prev) => new Set([...prev, id]))
    if (selectedMatch === id) setSelectedMatch(null)
  }

  const handleReject = (id: string) => {
    setRejectedMatches((prev) => new Set([...prev, id]))
    if (selectedMatch === id) setSelectedMatch(null)
  }

  const selectedRec = recommendations.find((r) => r.id === selectedMatch)

  const getScoreColour = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-50'
    if (score >= 60) return 'text-teal-600 bg-teal-50'
    if (score >= 40) return 'text-amber-600 bg-amber-50'
    return 'text-red-600 bg-red-50'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Zap className="h-6 w-6 text-purple-600" />
          Intelligent Matching Engine
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Transparent weighted scoring — not machine learning. Each recommendation includes a full explanation.
        </p>
      </div>

      {/* Algorithm info */}
      <Card className="border-blue-100 bg-blue-50/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-800 mb-2">How Matching Scores Are Calculated</p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {[
                  { label: 'Urgency', weight: 30 },
                  { label: 'Resource Coverage', weight: 25 },
                  { label: 'Geographic Proximity', weight: 20 },
                  { label: 'Waiting Time', weight: 15 },
                  { label: 'Delivery Feasibility', weight: 10 },
                ].map((factor) => (
                  <div key={factor.label} className="rounded-lg bg-white border border-blue-100 p-2 text-center">
                    <div className="text-sm font-bold text-blue-600">{factor.weight}%</div>
                    <div className="text-[10px] text-blue-700">{factor.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{recommendations.length}</div>
            <div className="text-xs text-muted-foreground">Total Recommendations</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-amber-600">{activeRecs.length}</div>
            <div className="text-xs text-muted-foreground">Awaiting Decision</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-emerald-600">{approvedMatches.size}</div>
            <div className="text-xs text-muted-foreground">Approved This Session</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Recommendations list */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Recommendations ({activeRecs.length})
          </h2>

          {activeRecs.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-3" />
                <p className="font-medium">All recommendations resolved</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {approvedMatches.size} approved, {rejectedMatches.size} rejected
                </p>
              </CardContent>
            </Card>
          ) : (
            activeRecs.map((rec) => {
              const request = DEMO_REQUESTS.find((r) => r.id === rec.request_id)
              const donation = DEMO_DONATIONS.find((d) => d.id === rec.donation_id)
              const catConf = RESOURCE_CATEGORIES.find((c) => {
                const item = request?.items.find((i) => i.id === rec.request_item_id)
                return c.value === item?.category
              })

              return (
                <Card
                  key={rec.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${selectedMatch === rec.id ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => setSelectedMatch(rec.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className={`text-sm font-bold px-2 py-0.5 rounded-full ${getScoreColour(rec.score)}`}>
                            {rec.score}/100
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {catConf?.icon} {catConf?.label}
                          </span>
                        </div>
                        <p className="text-xs font-medium truncate">{request?.title}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          {request?.district} · {rec.suggested_quantity} {rec.unit} suggested
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          Donor: {donation?.donor_name}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-1.5 mt-3">
                      <Button
                        size="sm"
                        variant="success"
                        className="flex-1 h-7 text-xs"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleApprove(rec.id)
                        }}
                      >
                        <CheckCircle2 className="h-3 w-3" /> Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 h-7 text-xs text-destructive hover:bg-red-50"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleReject(rec.id)
                        }}
                      >
                        <XCircle className="h-3 w-3" /> Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-3">
          {selectedRec ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <span className={`text-lg font-bold px-3 py-1 rounded-full ${getScoreColour(selectedRec.score)}`}>
                    Match Score: {selectedRec.score}/100
                  </span>
                </CardTitle>
                <CardDescription>
                  Recommendation ID: {selectedRec.id.substring(0, 8)}…
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Score breakdown */}
                <div>
                  <h3 className="text-sm font-semibold mb-3">Score Breakdown</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'Urgency (30%)', value: selectedRec.score_breakdown.urgency, weight: 0.30 },
                      { label: 'Resource Coverage (25%)', value: selectedRec.score_breakdown.resource_coverage, weight: 0.25 },
                      { label: 'Geographic Proximity (20%)', value: selectedRec.score_breakdown.geographic_proximity, weight: 0.20 },
                      { label: 'Waiting Time (15%)', value: selectedRec.score_breakdown.waiting_time, weight: 0.15 },
                      { label: 'Delivery Feasibility (10%)', value: selectedRec.score_breakdown.delivery_feasibility, weight: 0.10 },
                    ].map((factor) => (
                      <div key={factor.label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">{factor.label}</span>
                          <span className="font-medium">{factor.value.toFixed(0)}/100</span>
                        </div>
                        <Progress value={factor.value} className="h-1.5" />
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Explanation */}
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Info className="h-4 w-4 text-blue-600" />
                    Why This Match Was Recommended
                  </h3>
                  <ul className="space-y-2">
                    {selectedRec.explanation.map((reason, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                {/* Allocation preview */}
                <div>
                  <h3 className="text-sm font-semibold mb-3">Allocation Preview</h3>
                  <div className="rounded-lg border border-border p-3 bg-muted/30 text-sm space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Suggested quantity</span>
                      <span className="font-medium">{selectedRec.suggested_quantity} {selectedRec.unit}</span>
                    </div>
                    {(() => {
                      const request = DEMO_REQUESTS.find((r) => r.id === selectedRec.request_id)
                      const donation = DEMO_DONATIONS.find((d) => d.id === selectedRec.donation_id)
                      const reqItem = request?.items.find((i) => i.id === selectedRec.request_item_id)
                      const donItem = donation?.items.find((i) => i.id === selectedRec.donation_item_id)
                      return (
                        <>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Request reference</span>
                            <code className="text-xs">{selectedRec.request_reference}</code>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Donation reference</span>
                            <code className="text-xs">{selectedRec.donation_reference}</code>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Remaining need</span>
                            <span className="font-medium">
                              {reqItem ? reqItem.quantity_requested - reqItem.quantity_allocated : '—'} {reqItem?.unit}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Available from donor</span>
                            <span className="font-medium">
                              {donItem ? donItem.quantity_total - donItem.quantity_reserved : '—'} {donItem?.unit}
                            </span>
                          </div>
                        </>
                      )
                    })()}
                  </div>

                  <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-100 text-xs text-amber-800 flex gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    This is a preview. Approve to create a confirmed allocation. No inventory is reserved until approval.
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="success"
                    className="flex-1"
                    onClick={() => handleApprove(selectedRec.id)}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve Allocation
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 text-destructive hover:bg-red-50"
                    onClick={() => handleReject(selectedRec.id)}
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-20 text-center">
                <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-30" />
                <p className="text-muted-foreground">
                  Select a recommendation to view its full explanation and score breakdown.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

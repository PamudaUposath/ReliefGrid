/**
 * ReliefGrid Intelligent Resource Matching Engine
 *
 * Uses a configurable weighted scoring model (NOT machine learning).
 * Weights are configurable by coordinators.
 *
 * Scoring factors:
 *  - Urgency (30%): request priority level
 *  - Resource Coverage (25%): donation covers what fraction of the need
 *  - Geographic Proximity (20%): same district / nearby area
 *  - Waiting Time (15%): how long the request has been verified without allocation
 *  - Delivery Feasibility (10%): volunteer availability, logistics
 */

import type {
  ResourceRequest,
  DonationOffer,
  RequestItem,
  DonationItem,
  MatchRecommendation,
  ScoreBreakdown,
  Priority,
  MeasurementUnit,
} from '@/types'
import { MATCHING_WEIGHTS, COMPATIBLE_UNITS, DISTRICT_COORDINATES } from '@/lib/constants'
import { haversineDistance, generateId } from '@/lib/utils'

// Normalised scores are 0–100

function scoreUrgency(priority: Priority): number {
  const scores: Record<Priority, number> = {
    critical: 100,
    high: 75,
    medium: 45,
    low: 20,
  }
  return scores[priority]
}

function scoreResourceCoverage(
  donationQty: number,
  requestedQty: number,
  donationUnit: MeasurementUnit,
  requestUnit: MeasurementUnit
): number {
  if (!COMPATIBLE_UNITS[requestUnit]?.includes(donationUnit)) return 0
  const coverageRatio = Math.min(donationQty / requestedQty, 1.5)
  // Sweet spot: 80–110% coverage scores highest
  if (coverageRatio >= 0.8 && coverageRatio <= 1.1) return 100
  if (coverageRatio >= 0.5) return 60 + (coverageRatio - 0.5) * 100
  return coverageRatio * 120
}

function scoreGeographicProximity(
  requestDistrict: string,
  donationDistrict: string
): number {
  if (requestDistrict === donationDistrict) return 100
  const reqCoords = DISTRICT_COORDINATES[requestDistrict]
  const donCoords = DISTRICT_COORDINATES[donationDistrict]
  if (!reqCoords || !donCoords) return 50
  const distanceKm = haversineDistance(
    reqCoords.lat,
    reqCoords.lng,
    donCoords.lat,
    donCoords.lng
  )
  if (distanceKm <= 20) return 90
  if (distanceKm <= 50) return 75
  if (distanceKm <= 100) return 55
  if (distanceKm <= 200) return 35
  return 15
}

function scoreWaitingTime(verifiedAt: string | undefined, createdAt: string): number {
  const baseDate = verifiedAt ? new Date(verifiedAt) : new Date(createdAt)
  const ageHours = (Date.now() - baseDate.getTime()) / 3600000
  if (ageHours >= 168) return 100 // 7+ days
  if (ageHours >= 72) return 80
  if (ageHours >= 24) return 60
  if (ageHours >= 12) return 40
  return 20
}

function scoreDeliveryFeasibility(
  requestDistrict: string,
  donationDistrict: string
): number {
  if (requestDistrict === donationDistrict) return 100
  const reqCoords = DISTRICT_COORDINATES[requestDistrict]
  const donCoords = DISTRICT_COORDINATES[donationDistrict]
  if (!reqCoords || !donCoords) return 60
  const distanceKm = haversineDistance(
    reqCoords.lat,
    reqCoords.lng,
    donCoords.lat,
    donCoords.lng
  )
  if (distanceKm <= 50) return 90
  if (distanceKm <= 100) return 70
  if (distanceKm <= 200) return 50
  return 30
}

export interface MatchInput {
  request: ResourceRequest
  requestItem: RequestItem
  donation: DonationOffer
  donationItem: DonationItem
  weights?: typeof MATCHING_WEIGHTS
}

export function computeMatchScore(input: MatchInput): ScoreBreakdown {
  const w = input.weights ?? MATCHING_WEIGHTS
  const { request, requestItem, donation, donationItem } = input

  const availableQty = donationItem.quantity_total - donationItem.quantity_reserved
  const remainingNeed =
    requestItem.quantity_requested -
    requestItem.quantity_allocated

  const ZERO: ScoreBreakdown = {
    urgency: 0, resource_coverage: 0, geographic_proximity: 0,
    waiting_time: 0, delivery_feasibility: 0, total: 0,
  }

  if (remainingNeed <= 0 || availableQty <= 0) return ZERO

  // Category must match for any allocation to make sense
  if (requestItem.category !== donationItem.category) return ZERO

  const urgency = scoreUrgency(request.priority)
  const resource_coverage = scoreResourceCoverage(
    availableQty,
    remainingNeed,
    donationItem.unit,
    requestItem.unit
  )
  const geographic_proximity = scoreGeographicProximity(
    request.district,
    donation.district
  )
  const waiting_time = scoreWaitingTime(request.verified_at, request.created_at)
  const delivery_feasibility = scoreDeliveryFeasibility(
    request.district,
    donation.district
  )

  const total = Math.round(
    urgency * w.urgency +
    resource_coverage * w.resource_coverage +
    geographic_proximity * w.geographic_proximity +
    waiting_time * w.waiting_time +
    delivery_feasibility * w.delivery_feasibility
  )

  return {
    urgency,
    resource_coverage,
    geographic_proximity,
    waiting_time,
    delivery_feasibility,
    total,
  }
}

export function buildExplanation(
  scoreBreakdown: ScoreBreakdown,
  request: ResourceRequest,
  requestItem: RequestItem,
  donation: DonationOffer,
  donationItem: DonationItem
): string[] {
  const explanations: string[] = []
  const availableQty = donationItem.quantity_total - donationItem.quantity_reserved
  const remainingNeed = requestItem.quantity_requested - requestItem.quantity_allocated
  const coveragePct = Math.round((availableQty / remainingNeed) * 100)

  // Category match
  if (requestItem.category === donationItem.category) {
    explanations.push(`Compatible resource category: ${requestItem.category.replace('_', ' ')}`)
  }

  // Priority
  if (request.priority === 'critical') {
    explanations.push('Critical priority — immediate need verified')
  } else if (request.priority === 'high') {
    explanations.push('High-priority verified request')
  }

  // Coverage
  if (coveragePct >= 80 && coveragePct <= 110) {
    explanations.push(`Donation covers ${coveragePct}% of the outstanding need`)
  } else if (coveragePct > 110) {
    explanations.push(`Donation exceeds the outstanding need (${coveragePct}%) — partial allocation recommended`)
  } else if (coveragePct >= 50) {
    explanations.push(`Donation covers ${coveragePct}% of the outstanding need`)
  } else {
    explanations.push(`Partial match: donation covers ${coveragePct}% of the need`)
  }

  // Geography
  if (request.district === donation.district) {
    explanations.push(`Same district (${request.district}) — local delivery`)
  } else if (scoreBreakdown.geographic_proximity >= 75) {
    explanations.push(`Nearby district — feasible delivery`)
  }

  // Waiting time
  const verifiedAt = request.verified_at ? new Date(request.verified_at) : new Date(request.created_at)
  const ageHours = (Date.now() - verifiedAt.getTime()) / 3600000
  if (ageHours >= 72) {
    explanations.push(`Request has been verified for ${Math.round(ageHours / 24)} days without allocation`)
  }

  return explanations
}

export function generateRecommendations(
  requests: ResourceRequest[],
  donations: DonationOffer[],
  weights?: typeof MATCHING_WEIGHTS
): MatchRecommendation[] {
  const recommendations: MatchRecommendation[] = []

  for (const request of requests) {
    // Only match verified requests that still need resources
    if (request.status !== 'verified' && request.status !== 'partially_fulfilled') continue

    for (const requestItem of request.items) {
      const remainingNeed =
        requestItem.quantity_requested - requestItem.quantity_allocated
      if (remainingNeed <= 0) continue

      for (const donation of donations) {
        if (donation.status === 'cancelled' || donation.status === 'expired') continue

        for (const donationItem of donation.items) {
          const availableQty =
            donationItem.quantity_total - donationItem.quantity_reserved
          if (availableQty <= 0) continue

          // Category compatibility check
          if (requestItem.category !== donationItem.category) continue

          // Unit compatibility
          if (!COMPATIBLE_UNITS[requestItem.unit]?.includes(donationItem.unit)) continue

          const scoreBreakdown = computeMatchScore({
            request,
            requestItem,
            donation,
            donationItem,
            weights,
          })

          if (scoreBreakdown.total < 20) continue // Skip very low-quality matches

          const suggestedQty = Math.min(availableQty, remainingNeed)
          const explanation = buildExplanation(
            scoreBreakdown,
            request,
            requestItem,
            donation,
            donationItem
          )

          recommendations.push({
            id: generateId(),
            request_id: request.id,
            request_reference: request.reference,
            donation_id: donation.id,
            donation_reference: donation.reference,
            request_item_id: requestItem.id,
            donation_item_id: donationItem.id,
            score: scoreBreakdown.total,
            score_breakdown: scoreBreakdown,
            suggested_quantity: suggestedQty,
            unit: requestItem.unit,
            status: 'pending',
            generated_at: new Date().toISOString(),
            explanation,
          })
        }
      }
    }
  }

  // Sort by score descending, then by waiting time descending
  recommendations.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return (
      b.score_breakdown.waiting_time - a.score_breakdown.waiting_time
    )
  })

  return recommendations
}

export function calculateShortages(
  requests: ResourceRequest[]
): Record<string, Record<string, number>> {
  const shortages: Record<string, Record<string, number>> = {}

  for (const request of requests) {
    if (
      request.status !== 'verified' &&
      request.status !== 'partially_fulfilled' &&
      request.status !== 'submitted' &&
      request.status !== 'under_review'
    ) {
      continue
    }

    for (const item of request.items) {
      const key = `${request.district}:${item.category}`
      if (!shortages[key]) shortages[key] = { requested: 0, allocated: 0, delivered: 0 }
      shortages[key].requested += item.quantity_requested
      shortages[key].allocated += item.quantity_allocated
      shortages[key].delivered += item.quantity_delivered
    }
  }

  return shortages
}

// Idempotency: same inputs always produce the same score (deterministic)
export function computeDeterministicScore(
  requestId: string,
  donationId: string,
  requests: ResourceRequest[],
  donations: DonationOffer[]
): MatchRecommendation[] {
  const request = requests.find((r) => r.id === requestId)
  const donation = donations.find((d) => d.id === donationId)
  if (!request || !donation) return []

  return generateRecommendations([request], [donation])
}

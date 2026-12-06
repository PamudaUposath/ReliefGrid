/**
 * ReliefGrid — Matching Engine Unit Tests
 */

import { describe, it, expect, beforeEach } from 'vitest'
import {
  computeMatchScore,
  generateRecommendations,
  calculateShortages,
} from '@/lib/matching-engine'
import type {
  ResourceRequest,
  DonationOffer,
  RequestItem,
  DonationItem,
} from '@/types'

// ---- Fixtures ----

const makeRequest = (overrides: Partial<ResourceRequest> = {}): ResourceRequest => ({
  id: 'req-001',
  reference: 'RG26-001',
  title: 'Test Request',
  community_id: 'com-001',
  submitted_by: 'user-001',
  status: 'verified',
  priority: 'high',
  district: 'Colombo',
  household_count: 50,
  created_at: new Date(Date.now() - 72 * 3600000).toISOString(),
  updated_at: new Date().toISOString(),
  items: [],
  ...overrides,
})

const makeRequestItem = (overrides: Partial<RequestItem> = {}): RequestItem => ({
  id: 'ritem-001',
  request_id: 'req-001',
  category: 'food',
  description: 'Food packs',
  quantity_requested: 100,
  quantity_allocated: 0,
  quantity_delivered: 0,
  unit: 'pack',
  ...overrides,
})

const makeDonation = (overrides: Partial<DonationOffer> = {}): DonationOffer => ({
  id: 'don-001',
  reference: 'RG26-DON001',
  donor_id: 'user-002',
  status: 'available',
  district: 'Colombo',
  available_from: new Date().toISOString(),
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  items: [],
  ...overrides,
})

const makeDonationItem = (overrides: Partial<DonationItem> = {}): DonationItem => ({
  id: 'ditem-001',
  donation_id: 'don-001',
  category: 'food',
  description: 'Food packs',
  quantity_total: 150,
  quantity_reserved: 0,
  quantity_delivered: 0,
  unit: 'pack',
  ...overrides,
})

// ---- Tests ----

describe('Matching Engine — computeMatchScore', () => {
  it('returns zero for incompatible categories', () => {
    const req = makeRequest()
    const reqItem = makeRequestItem({ category: 'food' })
    const don = makeDonation()
    const donItem = makeDonationItem({ category: 'clothing' })

    const score = computeMatchScore({
      request: req,
      requestItem: reqItem,
      donation: don,
      donationItem: donItem,
    })
    expect(score.total).toBe(0)
  })

  it('returns zero for incompatible units', () => {
    const req = makeRequest()
    const reqItem = makeRequestItem({ unit: 'kg' })
    const don = makeDonation()
    const donItem = makeDonationItem({ unit: 'pack' }) // incompatible with kg

    const score = computeMatchScore({
      request: req,
      requestItem: reqItem,
      donation: don,
      donationItem: donItem,
    })
    expect(score.resource_coverage).toBe(0)
  })

  it('gives highest urgency score to critical priority', () => {
    const req = makeRequest({ priority: 'critical' })
    const reqItem = makeRequestItem()
    const don = makeDonation()
    const donItem = makeDonationItem()

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.urgency).toBe(100)
  })

  it('gives lowest urgency score to low priority', () => {
    const req = makeRequest({ priority: 'low' })
    const reqItem = makeRequestItem()
    const don = makeDonation()
    const donItem = makeDonationItem()

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.urgency).toBe(20)
  })

  it('gives maximum proximity score for same district', () => {
    const req = makeRequest({ district: 'Colombo' })
    const reqItem = makeRequestItem()
    const don = makeDonation({ district: 'Colombo' })
    const donItem = makeDonationItem()

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.geographic_proximity).toBe(100)
  })

  it('gives lower proximity score for distant districts', () => {
    const req = makeRequest({ district: 'Colombo' })
    const reqItem = makeRequestItem()
    const don = makeDonation({ district: 'Jaffna' })
    const donItem = makeDonationItem()

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.geographic_proximity).toBeLessThan(50)
  })

  it('total score is weighted sum of components', () => {
    const req = makeRequest({ priority: 'high', district: 'Colombo' })
    const reqItem = makeRequestItem({ quantity_requested: 100, quantity_allocated: 0 })
    const don = makeDonation({ district: 'Colombo' })
    const donItem = makeDonationItem({ quantity_total: 100, quantity_reserved: 0 })

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.total).toBeGreaterThan(0)
    expect(score.total).toBeLessThanOrEqual(100)
  })

  it('returns zero total when all quantity already allocated', () => {
    const req = makeRequest()
    const reqItem = makeRequestItem({ quantity_requested: 100, quantity_allocated: 100 })
    const don = makeDonation()
    const donItem = makeDonationItem()

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.total).toBe(0)
  })

  it('returns zero total when all donation quantity reserved', () => {
    const req = makeRequest()
    const reqItem = makeRequestItem()
    const don = makeDonation()
    const donItem = makeDonationItem({ quantity_total: 100, quantity_reserved: 100 })

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.total).toBe(0)
  })
})

describe('Matching Engine — generateRecommendations', () => {
  it('generates recommendations for matching verified requests and available donations', () => {
    const reqItem = makeRequestItem()
    const req = makeRequest({ items: [reqItem] })
    const donItem = makeDonationItem()
    const don = makeDonation({ items: [donItem] })

    const recs = generateRecommendations([req], [don])
    expect(recs.length).toBeGreaterThan(0)
  })

  it('does NOT match unverified requests', () => {
    const reqItem = makeRequestItem()
    const req = makeRequest({ status: 'submitted', items: [reqItem] })
    const donItem = makeDonationItem()
    const don = makeDonation({ items: [donItem] })

    const recs = generateRecommendations([req], [don])
    expect(recs.length).toBe(0)
  })

  it('does NOT match cancelled donations', () => {
    const reqItem = makeRequestItem()
    const req = makeRequest({ items: [reqItem] })
    const donItem = makeDonationItem()
    const don = makeDonation({ status: 'cancelled', items: [donItem] })

    const recs = generateRecommendations([req], [don])
    expect(recs.length).toBe(0)
  })

  it('does NOT match incompatible categories', () => {
    const reqItem = makeRequestItem({ category: 'food' })
    const req = makeRequest({ items: [reqItem] })
    const donItem = makeDonationItem({ category: 'clothing' })
    const don = makeDonation({ items: [donItem] })

    const recs = generateRecommendations([req], [don])
    expect(recs.length).toBe(0)
  })

  it('sorts recommendations by score descending', () => {
    const reqItem1 = makeRequestItem({ id: 'ri1' })
    const req1 = makeRequest({ id: 'r1', priority: 'critical', items: [reqItem1] })
    const reqItem2 = makeRequestItem({ id: 'ri2' })
    const req2 = makeRequest({ id: 'r2', priority: 'low', items: [reqItem2] })
    const donItem = makeDonationItem()
    const don = makeDonation({ items: [donItem] })

    const recs = generateRecommendations([req1, req2], [don])
    for (let i = 1; i < recs.length; i++) {
      expect(recs[i - 1].score).toBeGreaterThanOrEqual(recs[i].score)
    }
  })

  it('is deterministic — same inputs produce same scores', () => {
    const reqItem = makeRequestItem()
    const req = makeRequest({ items: [reqItem] })
    const donItem = makeDonationItem()
    const don = makeDonation({ items: [donItem] })

    const recs1 = generateRecommendations([req], [don])
    const recs2 = generateRecommendations([req], [don])

    expect(recs1.length).toBe(recs2.length)
    if (recs1.length > 0) {
      expect(recs1[0].score).toBe(recs2[0].score)
    }
  })

  it('suggests quantity as min of available donation and remaining need', () => {
    const reqItem = makeRequestItem({ quantity_requested: 100, quantity_allocated: 0 })
    const req = makeRequest({ items: [reqItem] })
    const donItem = makeDonationItem({ quantity_total: 60, quantity_reserved: 0 })
    const don = makeDonation({ items: [donItem] })

    const recs = generateRecommendations([req], [don])
    expect(recs.length).toBeGreaterThan(0)
    expect(recs[0].suggested_quantity).toBe(60)
  })

  it('handles fully allocated request items', () => {
    const reqItem = makeRequestItem({ quantity_requested: 100, quantity_allocated: 100 })
    const req = makeRequest({ items: [reqItem] })
    const donItem = makeDonationItem()
    const don = makeDonation({ items: [donItem] })

    const recs = generateRecommendations([req], [don])
    expect(recs.length).toBe(0)
  })

  it('handles invalid (zero) quantities gracefully', () => {
    const reqItem = makeRequestItem({ quantity_requested: 0 })
    const req = makeRequest({ items: [reqItem] })
    const donItem = makeDonationItem()
    const don = makeDonation({ items: [donItem] })

    // Should not throw
    expect(() => generateRecommendations([req], [don])).not.toThrow()
  })
})

describe('Matching Engine — calculateShortages', () => {
  it('calculates shortages correctly for a district', () => {
    const reqItem = makeRequestItem({ quantity_requested: 100, quantity_allocated: 30, quantity_delivered: 10 })
    const req = makeRequest({ district: 'Colombo', status: 'verified', items: [reqItem] })

    const shortages = calculateShortages([req])
    const key = 'Colombo:food'
    expect(shortages[key]).toBeDefined()
    expect(shortages[key].requested).toBe(100)
    expect(shortages[key].allocated).toBe(30)
    expect(shortages[key].delivered).toBe(10)
  })

  it('excludes fulfilled requests from shortage calculation', () => {
    const reqItem = makeRequestItem({ quantity_requested: 100, quantity_allocated: 100, quantity_delivered: 100 })
    const req = makeRequest({ status: 'fulfilled', items: [reqItem] })

    const shortages = calculateShortages([req])
    expect(shortages['Colombo:food']).toBeUndefined()
  })

  it('aggregates multiple requests in the same district', () => {
    const item1 = makeRequestItem({ id: 'ri1', quantity_requested: 50, quantity_allocated: 0, quantity_delivered: 0 })
    const item2 = makeRequestItem({ id: 'ri2', quantity_requested: 80, quantity_allocated: 20, quantity_delivered: 0 })
    const req1 = makeRequest({ id: 'r1', district: 'Colombo', status: 'verified', items: [item1] })
    const req2 = makeRequest({ id: 'r2', district: 'Colombo', status: 'partially_fulfilled', items: [item2] })

    const shortages = calculateShortages([req1, req2])
    expect(shortages['Colombo:food'].requested).toBe(130)
    expect(shortages['Colombo:food'].allocated).toBe(20)
  })
})

describe('Matching Engine — Priority Calculations', () => {
  it.each([
    ['critical', 100],
    ['high', 75],
    ['medium', 45],
    ['low', 20],
  ] as const)('priority %s maps to urgency score %i', (priority, expected) => {
    const req = makeRequest({ priority })
    const reqItem = makeRequestItem()
    const don = makeDonation()
    const donItem = makeDonationItem()

    const score = computeMatchScore({ request: req, requestItem: reqItem, donation: don, donationItem: donItem })
    expect(score.urgency).toBe(expected)
  })
})

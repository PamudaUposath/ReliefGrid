// ============================================================
// ReliefGrid — Core Type Definitions
// ============================================================

export type UserRole =
  | 'public'
  | 'donor'
  | 'community_rep'
  | 'volunteer'
  | 'coordinator'
  | 'admin'

export type ResourceCategory =
  | 'food'
  | 'drinking_water'
  | 'clothing'
  | 'hygiene_products'
  | 'school_supplies'
  | 'shelter_supplies'
  | 'cleaning_supplies'
  | 'other'

export type RequestStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'verified'
  | 'partially_fulfilled'
  | 'fulfilled'
  | 'closed'
  | 'rejected'

export type DonationStatus =
  | 'available'
  | 'partially_reserved'
  | 'fully_reserved'
  | 'cancelled'
  | 'expired'

export type AllocationStatus =
  | 'recommended'
  | 'pending_approval'
  | 'approved'
  | 'rejected'
  | 'cancelled'

export type DeliveryStatus =
  | 'pending_assignment'
  | 'assigned'
  | 'pickup_scheduled'
  | 'collected'
  | 'in_transit'
  | 'delivered'
  | 'confirmed'
  | 'failed'

export type Priority = 'low' | 'medium' | 'high' | 'critical'

export type MeasurementUnit =
  | 'kg'
  | 'g'
  | 'litre'
  | 'ml'
  | 'pack'
  | 'box'
  | 'unit'
  | 'set'
  | 'bag'
  | 'bundle'

// ---- Entities ----

export interface UserProfile {
  id: string
  email: string
  full_name: string
  role: UserRole
  organisation_id?: string
  phone?: string
  district?: string
  created_at: string
  updated_at: string
  is_active: boolean
}

export interface Organisation {
  id: string
  name: string
  type: 'ngo' | 'government' | 'community' | 'donor_org' | 'other'
  registration_number?: string
  district?: string
  contact_email?: string
  is_verified: boolean
  created_at: string
}

export interface Community {
  id: string
  name: string
  district: string
  grama_niladhari_division?: string
  approximate_lat?: number
  approximate_lng?: number
  household_count?: number
  created_at: string
}

export interface ResourceRequest {
  id: string
  reference: string
  title: string
  community_id: string
  community_name?: string
  submitted_by: string
  submitter_name?: string
  status: RequestStatus
  priority: Priority
  district: string
  approximate_lat?: number
  approximate_lng?: number
  household_count: number
  required_date?: string
  description?: string
  verification_notes?: string
  verified_by?: string
  verified_at?: string
  created_at: string
  updated_at: string
  items: RequestItem[]
}

export interface RequestItem {
  id: string
  request_id: string
  category: ResourceCategory
  description: string
  quantity_requested: number
  quantity_allocated: number
  quantity_delivered: number
  unit: MeasurementUnit
  notes?: string
}

export interface DonationOffer {
  id: string
  reference: string
  donor_id: string
  donor_name?: string
  organisation_id?: string
  status: DonationStatus
  district: string
  pickup_location?: string
  pickup_instructions?: string
  available_from: string
  available_until?: string
  notes?: string
  created_at: string
  updated_at: string
  items: DonationItem[]
}

export interface DonationItem {
  id: string
  donation_id: string
  category: ResourceCategory
  description: string
  quantity_total: number
  quantity_reserved: number
  quantity_delivered: number
  unit: MeasurementUnit
  notes?: string
}

export interface MatchRecommendation {
  id: string
  request_id: string
  request_reference?: string
  donation_id: string
  donation_reference?: string
  request_item_id: string
  donation_item_id: string
  score: number
  score_breakdown: ScoreBreakdown
  suggested_quantity: number
  unit: MeasurementUnit
  status: 'pending' | 'accepted' | 'rejected' | 'expired'
  generated_at: string
  expires_at?: string
  explanation: string[]
}

export interface ScoreBreakdown {
  urgency: number
  resource_coverage: number
  geographic_proximity: number
  waiting_time: number
  delivery_feasibility: number
  total: number
}

export interface Allocation {
  id: string
  reference: string
  recommendation_id?: string
  request_id: string
  request_reference?: string
  donation_id: string
  donation_reference?: string
  request_item_id: string
  donation_item_id: string
  quantity: number
  unit: MeasurementUnit
  status: AllocationStatus
  approved_by?: string
  approved_at?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface DeliveryAssignment {
  id: string
  reference: string
  allocation_id: string
  volunteer_id?: string
  volunteer_name?: string
  status: DeliveryStatus
  pickup_address?: string
  delivery_address?: string
  scheduled_pickup?: string
  scheduled_delivery?: string
  actual_pickup?: string
  actual_delivery?: string
  confirmation_code?: string
  confirmed_by?: string
  confirmed_at?: string
  notes?: string
  created_at: string
  updated_at: string
  events: DeliveryEvent[]
}

export interface DeliveryEvent {
  id: string
  assignment_id: string
  status: DeliveryStatus
  recorded_by: string
  recorded_at: string
  notes?: string
  location_lat?: number
  location_lng?: number
}

export interface AuditLog {
  id: string
  entity_type: string
  entity_id: string
  action: string
  performed_by: string
  performed_at: string
  old_values?: Record<string, unknown>
  new_values?: Record<string, unknown>
  ip_address?: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  action_url?: string
  created_at: string
}

// ---- Dashboard / Analytics ----

export interface ImpactStats {
  total_verified_requests: number
  total_fulfilled_requests: number
  households_assisted: number
  total_allocations: number
  total_deliveries_confirmed: number
  avg_verification_to_allocation_hours: number
  avg_allocation_to_delivery_hours: number
  outstanding_shortages: number
  donation_utilisation_rate: number
  volunteer_completion_rate: number
  prevented_duplicate_allocations: number
}

export interface RegionalShortage {
  district: string
  category: ResourceCategory
  total_requested: number
  total_allocated: number
  total_delivered: number
  shortage: number
  fulfilment_percentage: number
  request_count: number
  priority_level: Priority
}

export interface ResourceGapData {
  district: string
  shortages: RegionalShortage[]
  lat: number
  lng: number
  population_estimate?: number
}

// ---- Demo Mode ----

export interface DemoState {
  role: UserRole
  step: number
  created_request_id?: string
  created_donation_id?: string
  allocation_id?: string
  delivery_id?: string
  is_active: boolean
  started_at: string
}

// ---- Pagination ----

export interface PaginationParams {
  page: number
  per_page: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  per_page: number
  total_pages: number
}

// ---- API Responses ----

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
  success: boolean
}

// ---- i18n ----

export type Locale = 'en' | 'si' | 'ta'

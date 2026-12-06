import type { ResourceCategory, MeasurementUnit, Priority, RequestStatus, DeliveryStatus, AllocationStatus, DonationStatus } from '@/types'

export const RESOURCE_CATEGORIES: { value: ResourceCategory; label: string; icon: string }[] = [
  { value: 'food', label: 'Food', icon: '🍚' },
  { value: 'drinking_water', label: 'Drinking Water', icon: '💧' },
  { value: 'clothing', label: 'Clothing', icon: '👕' },
  { value: 'hygiene_products', label: 'Hygiene Products', icon: '🧴' },
  { value: 'school_supplies', label: 'School Supplies', icon: '📚' },
  { value: 'shelter_supplies', label: 'Shelter Supplies', icon: '⛺' },
  { value: 'cleaning_supplies', label: 'Cleaning Supplies', icon: '🧹' },
  { value: 'other', label: 'Other Essentials', icon: '📦' },
]

export const MEASUREMENT_UNITS: { value: MeasurementUnit; label: string }[] = [
  { value: 'kg', label: 'Kilograms (kg)' },
  { value: 'g', label: 'Grams (g)' },
  { value: 'litre', label: 'Litres (L)' },
  { value: 'ml', label: 'Millilitres (ml)' },
  { value: 'pack', label: 'Packs' },
  { value: 'box', label: 'Boxes' },
  { value: 'unit', label: 'Units' },
  { value: 'set', label: 'Sets' },
  { value: 'bag', label: 'Bags' },
  { value: 'bundle', label: 'Bundles' },
]

export const PRIORITY_LEVELS: { value: Priority; label: string; colour: string }[] = [
  { value: 'low', label: 'Low', colour: 'text-slate-500' },
  { value: 'medium', label: 'Medium', colour: 'text-amber-500' },
  { value: 'high', label: 'High', colour: 'text-orange-500' },
  { value: 'critical', label: 'Critical', colour: 'text-red-600' },
]

export const REQUEST_STATUSES: { value: RequestStatus; label: string; colour: string }[] = [
  { value: 'draft', label: 'Draft', colour: 'bg-slate-100 text-slate-700' },
  { value: 'submitted', label: 'Submitted', colour: 'bg-blue-100 text-blue-700' },
  { value: 'under_review', label: 'Under Review', colour: 'bg-yellow-100 text-yellow-700' },
  { value: 'verified', label: 'Verified', colour: 'bg-emerald-100 text-emerald-700' },
  { value: 'partially_fulfilled', label: 'Partially Fulfilled', colour: 'bg-teal-100 text-teal-700' },
  { value: 'fulfilled', label: 'Fulfilled', colour: 'bg-green-100 text-green-700' },
  { value: 'closed', label: 'Closed', colour: 'bg-slate-200 text-slate-600' },
  { value: 'rejected', label: 'Rejected', colour: 'bg-red-100 text-red-700' },
]

export const DELIVERY_STATUSES: { value: DeliveryStatus; label: string; colour: string }[] = [
  { value: 'pending_assignment', label: 'Pending Assignment', colour: 'bg-slate-100 text-slate-700' },
  { value: 'assigned', label: 'Assigned', colour: 'bg-blue-100 text-blue-700' },
  { value: 'pickup_scheduled', label: 'Pickup Scheduled', colour: 'bg-indigo-100 text-indigo-700' },
  { value: 'collected', label: 'Collected', colour: 'bg-purple-100 text-purple-700' },
  { value: 'in_transit', label: 'In Transit', colour: 'bg-orange-100 text-orange-700' },
  { value: 'delivered', label: 'Delivered', colour: 'bg-teal-100 text-teal-700' },
  { value: 'confirmed', label: 'Confirmed', colour: 'bg-green-100 text-green-700' },
  { value: 'failed', label: 'Failed', colour: 'bg-red-100 text-red-700' },
]

export const ALLOCATION_STATUSES: { value: AllocationStatus; label: string; colour: string }[] = [
  { value: 'recommended', label: 'Recommended', colour: 'bg-blue-100 text-blue-700' },
  { value: 'pending_approval', label: 'Pending Approval', colour: 'bg-yellow-100 text-yellow-700' },
  { value: 'approved', label: 'Approved', colour: 'bg-green-100 text-green-700' },
  { value: 'rejected', label: 'Rejected', colour: 'bg-red-100 text-red-700' },
  { value: 'cancelled', label: 'Cancelled', colour: 'bg-slate-100 text-slate-600' },
]

export const DONATION_STATUSES: { value: DonationStatus; label: string; colour: string }[] = [
  { value: 'available', label: 'Available', colour: 'bg-green-100 text-green-700' },
  { value: 'partially_reserved', label: 'Partially Reserved', colour: 'bg-blue-100 text-blue-700' },
  { value: 'fully_reserved', label: 'Fully Reserved', colour: 'bg-purple-100 text-purple-700' },
  { value: 'cancelled', label: 'Cancelled', colour: 'bg-red-100 text-red-700' },
  { value: 'expired', label: 'Expired', colour: 'bg-slate-100 text-slate-600' },
]

export const SRI_LANKA_DISTRICTS = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo',
  'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara',
  'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar',
  'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya',
  'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya',
]

export const MATCHING_WEIGHTS = {
  urgency: 0.30,
  resource_coverage: 0.25,
  geographic_proximity: 0.20,
  waiting_time: 0.15,
  delivery_feasibility: 0.10,
}

export const DISTRICT_COORDINATES: Record<string, { lat: number; lng: number }> = {
  'Colombo': { lat: 6.9271, lng: 79.8612 },
  'Gampaha': { lat: 7.0917, lng: 80.0137 },
  'Kalutara': { lat: 6.5854, lng: 79.9607 },
  'Kandy': { lat: 7.2906, lng: 80.6337 },
  'Matale': { lat: 7.4675, lng: 80.6234 },
  'Nuwara Eliya': { lat: 6.9497, lng: 80.7891 },
  'Galle': { lat: 6.0535, lng: 80.2210 },
  'Matara': { lat: 5.9549, lng: 80.5550 },
  'Hambantota': { lat: 6.1241, lng: 81.1185 },
  'Jaffna': { lat: 9.6615, lng: 80.0255 },
  'Kilinochchi': { lat: 9.3803, lng: 80.4001 },
  'Mannar': { lat: 8.9765, lng: 79.9043 },
  'Vavuniya': { lat: 8.7514, lng: 80.4971 },
  'Mullaitivu': { lat: 9.2671, lng: 80.8128 },
  'Batticaloa': { lat: 7.7102, lng: 81.6924 },
  'Ampara': { lat: 7.2983, lng: 81.6747 },
  'Trincomalee': { lat: 8.5874, lng: 81.2152 },
  'Kurunegala': { lat: 7.4818, lng: 80.3609 },
  'Puttalam': { lat: 8.0356, lng: 79.8283 },
  'Anuradhapura': { lat: 8.3114, lng: 80.4037 },
  'Polonnaruwa': { lat: 7.9403, lng: 81.0188 },
  'Badulla': { lat: 6.9895, lng: 81.0557 },
  'Monaragala': { lat: 6.8728, lng: 81.3493 },
  'Ratnapura': { lat: 6.7056, lng: 80.3847 },
  'Kegalle': { lat: 7.2513, lng: 80.3464 },
}

export const APP_NAME = 'ReliefGrid'
export const APP_TAGLINE = 'Connecting community needs with available resources.'
export const APP_VERSION = '1.0.0'

export const DEMO_WARNING = '⚠️ DEMO DATA — This is a demonstration environment with synthetic data.'

export const ITEMS_PER_PAGE = 20

export const COMPATIBLE_UNITS: Record<MeasurementUnit, MeasurementUnit[]> = {
  kg: ['kg', 'g'],
  g: ['g', 'kg'],
  litre: ['litre', 'ml'],
  ml: ['ml', 'litre'],
  pack: ['pack'],
  box: ['box'],
  unit: ['unit'],
  set: ['set'],
  bag: ['bag'],
  bundle: ['bundle'],
}

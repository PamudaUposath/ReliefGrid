/**
 * ReliefGrid Internationalisation
 * Supports: English (en), Sinhala (si), Tamil (ta)
 */

import type { Locale } from '@/types'

export const SUPPORTED_LOCALES: { code: Locale; name: string; nativeName: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', dir: 'ltr' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr' },
]

export const DEFAULT_LOCALE: Locale = 'en'

type TranslationRecord = Record<string, string>

// Translations stored in public/locales/<lang>/common.json
// This file provides the in-code fallback structure

export const translations: Record<Locale, TranslationRecord> = {
  en: {
    'app.name': 'ReliefGrid',
    'app.tagline': 'Connecting community needs with available resources.',
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.requests': 'Requests',
    'nav.donations': 'Donations',
    'nav.matching': 'Matching',
    'nav.map': 'Resource Map',
    'nav.volunteers': 'Volunteers',
    'nav.admin': 'Admin',
    'nav.demo': 'Live Demo',
    'nav.signIn': 'Sign In',
    'nav.signUp': 'Sign Up',
    'nav.signOut': 'Sign Out',
    'nav.profile': 'Profile',
    'button.submit': 'Submit',
    'button.cancel': 'Cancel',
    'button.save': 'Save',
    'button.delete': 'Delete',
    'button.edit': 'Edit',
    'button.view': 'View',
    'button.approve': 'Approve',
    'button.reject': 'Reject',
    'button.confirm': 'Confirm',
    'button.reset': 'Reset',
    'button.export': 'Export CSV',
    'button.print': 'Print',
    'status.draft': 'Draft',
    'status.submitted': 'Submitted',
    'status.under_review': 'Under Review',
    'status.verified': 'Verified',
    'status.partially_fulfilled': 'Partially Fulfilled',
    'status.fulfilled': 'Fulfilled',
    'status.closed': 'Closed',
    'status.rejected': 'Rejected',
    'status.available': 'Available',
    'priority.critical': 'Critical',
    'priority.high': 'High',
    'priority.medium': 'Medium',
    'priority.low': 'Low',
    'category.food': 'Food',
    'category.drinking_water': 'Drinking Water',
    'category.clothing': 'Clothing',
    'category.hygiene_products': 'Hygiene Products',
    'category.school_supplies': 'School Supplies',
    'category.shelter_supplies': 'Shelter Supplies',
    'category.cleaning_supplies': 'Cleaning Supplies',
    'category.other': 'Other Essentials',
    'offline.banner': 'You are offline. Changes will sync when connection returns.',
    'offline.syncing': 'Syncing pending changes…',
    'offline.synced': 'All changes synced.',
    'demo.banner': '⚠️ DEMO — Synthetic data for demonstration purposes only.',
    'validation.required': 'This field is required.',
    'validation.min': 'Must be at least {min}.',
    'validation.max': 'Must be at most {max}.',
    'error.generic': 'Something went wrong. Please try again.',
    'error.unauthorized': 'You are not authorised to perform this action.',
    'error.notFound': 'The requested resource was not found.',
  },
  si: {
    'app.name': 'ReliefGrid',
    'app.tagline': 'ප්‍රජා අවශ්‍යතා සහ ලබාගත හැකි සම්පත් සම්බන්ධ කිරීම.',
    'nav.home': 'මුල් පිටුව',
    'nav.dashboard': 'උපකරණ පුවරුව',
    'nav.requests': 'ඉල්ලීම්',
    'nav.donations': 'පරිත්‍යාග',
    'nav.matching': 'ගැලපීම',
    'nav.map': 'සම්පත් සිතියම',
    'nav.volunteers': 'ස්වේච්ඡා සේවකයින්',
    'nav.admin': 'පරිපාලනය',
    'nav.demo': 'සජීවී නිදර්ශනය',
    'nav.signIn': 'ඇතුල් වන්න',
    'nav.signUp': 'ලියාපදිංචි වන්න',
    'nav.signOut': 'පිටවන්න',
    'nav.profile': 'පැතිකඩ',
    'button.submit': 'ඉදිරිපත් කරන්න',
    'button.cancel': 'අවලංගු කරන්න',
    'button.save': 'සුරකින්න',
    'button.edit': 'සංස්කරණය කරන්න',
    'button.view': 'බලන්න',
    'button.approve': 'අනුමත කරන්න',
    'button.reject': 'ප්‍රතික්ෂේප කරන්න',
    'button.confirm': 'තහවුරු කරන්න',
    'status.draft': 'කෙටුම්පත',
    'status.submitted': 'ඉදිරිපත් කළා',
    'status.verified': 'සත්‍යාපිත',
    'status.fulfilled': 'සම්පූර්ණ කළා',
    'offline.banner': 'ඔබ නොබැඳිව සිටී. සම්බන්ධතාව ලබාගත් විට වෙනස්කම් සමමුහුර්ත වේ.',
    'demo.banner': '⚠️ නිදර්ශන — මෙය ප්‍රදර්ශන අරමුණු සඳහා පමණි.',
    'error.generic': 'යම් දෝෂයක් ඇති විය. නැවත උත්සාහ කරන්න.',
    'error.unauthorized': 'ඔබට මෙම ක්‍රියාව සිදු කිරීමට අවසර නැත.',
    'category.food': 'ආහාර',
    'category.drinking_water': 'පානීය ජලය',
    'category.clothing': 'ඇඳුම්',
    'category.hygiene_products': 'සෞඛ්‍ය නිෂ්පාදන',
    'category.school_supplies': 'පාසල් සැපයුම්',
    'category.shelter_supplies': 'නවාතැන් සැපයුම්',
    'category.cleaning_supplies': 'පිරිසිදු කිරීමේ සැපයුම්',
    'category.other': 'අනෙකුත් අත්‍යවශ්‍ය',
    'priority.critical': 'අවදානමට ලක්',
    'priority.high': 'ඉහළ',
    'priority.medium': 'මධ්‍යම',
    'priority.low': 'පහළ',
    'validation.required': 'මෙම ක්ෂේත්‍රය අවශ්‍ය වේ.',
  },
  ta: {
    'app.name': 'ReliefGrid',
    'app.tagline': 'சமூகத் தேவைகளை கிடைக்கக்கூடிய வளங்களுடன் இணைக்கிறது.',
    'nav.home': 'முகப்பு',
    'nav.dashboard': 'கட்டுப்பாட்டு பலகை',
    'nav.requests': 'கோரிக்கைகள்',
    'nav.donations': 'நன்கொடைகள்',
    'nav.matching': 'பொருத்துதல்',
    'nav.map': 'வள வரைபடம்',
    'nav.volunteers': 'தன்னார்வலர்கள்',
    'nav.admin': 'நிர்வாகம்',
    'nav.demo': 'நேரடி செய்முறை',
    'nav.signIn': 'உள்நுழைக',
    'nav.signUp': 'பதிவு செய்க',
    'nav.signOut': 'வெளியேறு',
    'nav.profile': 'சுயவிவரம்',
    'button.submit': 'சமர்ப்பிக்கவும்',
    'button.cancel': 'ரத்து செய்யவும்',
    'button.save': 'சேமிக்கவும்',
    'button.edit': 'திருத்தவும்',
    'button.view': 'பார்க்கவும்',
    'button.approve': 'அனுமதிக்கவும்',
    'button.reject': 'நிராகரிக்கவும்',
    'button.confirm': 'உறுதிப்படுத்தவும்',
    'status.draft': 'வரைவு',
    'status.submitted': 'சமர்ப்பிக்கப்பட்டது',
    'status.verified': 'சரிபார்க்கப்பட்டது',
    'status.fulfilled': 'நிறைவேற்றப்பட்டது',
    'offline.banner': 'நீங்கள் ஆஃப்லைனில் உள்ளீர்கள். இணைப்பு திரும்பும்போது மாற்றங்கள் ஒத்திசைக்கப்படும்.',
    'demo.banner': '⚠️ செய்முறை — இது விளக்க நோக்கங்களுக்கு மட்டுமே.',
    'error.generic': 'ஏதோ தவறாகியது. மீண்டும் முயற்சிக்கவும்.',
    'error.unauthorized': 'இந்த செயலைச் செய்ய உங்களுக்கு அனுமதி இல்லை.',
    'category.food': 'உணவு',
    'category.drinking_water': 'குடிநீர்',
    'category.clothing': 'ஆடைகள்',
    'category.hygiene_products': 'சுகாதார பொருட்கள்',
    'category.school_supplies': 'பள்ளி சாதனங்கள்',
    'category.shelter_supplies': 'தங்குமிட சாதனங்கள்',
    'category.cleaning_supplies': 'சுத்தப்படுத்தும் சாதனங்கள்',
    'category.other': 'பிற அத்தியாவசியங்கள்',
    'priority.critical': 'மிகவும் அவசரம்',
    'priority.high': 'அதிகம்',
    'priority.medium': 'நடுத்தரம்',
    'priority.low': 'குறைவு',
    'validation.required': 'இந்த புலம் தேவை.',
  },
}

export function t(key: string, locale: Locale = 'en', params?: Record<string, string | number>): string {
  const dict = translations[locale] || translations.en
  let result = dict[key] || translations.en[key] || key

  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      result = result.replace(`{${k}}`, String(v))
    })
  }

  return result
}

export function getLocaleFromStorage(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE
  const stored = localStorage.getItem('reliefgrid_locale')
  if (stored && ['en', 'si', 'ta'].includes(stored)) return stored as Locale
  return DEFAULT_LOCALE
}

export function setLocaleInStorage(locale: Locale): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('reliefgrid_locale', locale)
  }
}

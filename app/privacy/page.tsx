import React from 'react'
import Link from 'next/link'
import { Shield, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PublicHeader } from '@/components/layout/header'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <div className="container mx-auto px-4 pt-24 pb-16 max-w-3xl">
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link href="/"><ArrowLeft className="h-4 w-4" /> Back</Link>
        </Button>

        <div className="flex items-center gap-3 mb-8">
          <Shield className="h-8 w-8 text-teal-600" />
          <div>
            <h1 className="text-3xl font-bold">Privacy Policy</h1>
            <p className="text-muted-foreground text-sm">Last updated: December 2026</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none space-y-6 text-sm leading-relaxed">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800 text-sm">
            <strong>Hackathon project notice:</strong> ReliefGrid is a demonstration application built for the AWS Amplify Hackathon 2026/27. This privacy policy describes design intent. The platform does not currently collect real user data in the public demonstration.
          </div>

          <section>
            <h2 className="text-xl font-semibold mb-3">1. What We Collect</h2>
            <p>ReliefGrid collects only information necessary for resource coordination:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Account information: email address, full name, district.</li>
              <li>Community information: community name, district (not exact address).</li>
              <li>Resource requests: resource type, quantities, household count, district.</li>
              <li>Donation offers: resource type, quantities, district, availability period.</li>
              <li>Delivery confirmations: status updates and confirmation codes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. What We Do Not Collect</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>National identity card numbers or government identification.</li>
              <li>Exact residential addresses of community members or vulnerable individuals.</li>
              <li>Financial information or payment details.</li>
              <li>Biometric data.</li>
              <li>Medical or health information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. Location Data</h2>
            <p>
              Community locations are recorded at district level only. Approximate coordinates
              (at district centre level) are used solely for geographic proximity calculations
              in the resource matching engine. Exact locations of vulnerable individuals are
              never stored or displayed publicly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. How We Use Your Data</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>To match resource requests with available donations.</li>
              <li>To coordinate volunteer delivery assignments.</li>
              <li>To calculate and display anonymised impact statistics.</li>
              <li>To provide account authentication and access control.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. Data Sharing</h2>
            <p>
              We do not sell personal data. Community request information is shared in anonymised
              form with donors and coordinators for resource matching purposes. Donor contact
              information is not shared publicly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. Data Security</h2>
            <p>
              ReliefGrid uses AWS Amplify Gen 3 with row-level security policies enforced at the
              database level. All connections use HTTPS. Sensitive operations are logged in an
              audit trail.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Your Rights</h2>
            <p>
              You may request deletion of your account and associated personal data at any time
              by contacting us. Community request data may be retained in anonymised form for
              impact measurement purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">8. Contact</h2>
            <p>For privacy enquiries, contact the project maintainer via GitHub.</p>
          </section>
        </div>
      </div>
    </div>
  )
}

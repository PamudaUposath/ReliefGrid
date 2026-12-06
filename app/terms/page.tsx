import React from 'react'
import Link from 'next/link'
import { FileText, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PublicHeader } from '@/components/layout/header'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <div className="container mx-auto px-4 pt-24 pb-16 max-w-3xl">
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link href="/"><ArrowLeft className="h-4 w-4" /> Back</Link>
        </Button>

        <div className="flex items-center gap-3 mb-8">
          <FileText className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Terms of Use</h1>
            <p className="text-muted-foreground text-sm">Last updated: December 2026</p>
          </div>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-800">
            <strong>Important:</strong> ReliefGrid is a coordination tool, not an official emergency
            response service. In an emergency, always contact local emergency authorities first.
          </div>

          <section>
            <h2 className="text-xl font-semibold mb-3">1. What ReliefGrid Is</h2>
            <p>
              ReliefGrid is a community resource coordination platform that connects donors,
              volunteers, community representatives and coordinators. It is not an official
              government service, emergency response organisation or replacement for official
              disaster management authorities.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. Acceptable Use</h2>
            <p>By using ReliefGrid, you agree to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Submit only accurate and truthful resource requests and donation offers.</li>
              <li>Not submit duplicate requests or fraudulent information.</li>
              <li>Use the platform solely for legitimate humanitarian coordination.</li>
              <li>Not attempt to access other users&apos; data or escalate your own permissions.</li>
              <li>Not use the platform for commercial purposes without authorisation.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. Verification</h2>
            <p>
              All resource requests require coordinator verification before allocation.
              ReliefGrid does not guarantee that any specific resource request will be fulfilled.
              The platform provides matching recommendations only; allocation decisions require
              human coordinator approval.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. Disclaimer</h2>
            <p>
              ReliefGrid is provided as-is for coordination purposes. The platform does not
              guarantee delivery of resources, accuracy of requests, or availability of donations.
              All coordination is performed by human volunteers and coordinators.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. User Roles</h2>
            <p>
              Coordinator and administrator roles are assigned by the platform administration,
              not self-selected. Attempting to escalate your own permissions is a violation of
              these terms and will result in account suspension.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. Demonstration Data</h2>
            <p>
              The public demonstration mode uses entirely synthetic data. No real community
              members, donors, volunteers or resources are represented in the demonstration.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Changes to Terms</h2>
            <p>
              These terms may be updated. Continued use of the platform after changes constitutes
              acceptance of the updated terms.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

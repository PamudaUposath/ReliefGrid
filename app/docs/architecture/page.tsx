import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Layers, ArrowLeft } from 'lucide-react'

export default function ArchitectureDocsPage() {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/" className="flex items-center gap-1.5">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Layers className="h-6 w-6 text-teal-600" />
              System Architecture
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              ReliefGrid uses a Next.js App Router frontend paired with AWS Amplify Gen 3 backend services for authentication, managed PostgreSQL data storage, and real-time resource matching.
            </p>
            <p>
              Geospatial visualization is powered by MapLibre GL, and offline-first resilience is supported via IndexedDB caching.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DollarSign, ArrowLeft } from 'lucide-react'

export default function CostAnalysisDocsPage() {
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
              <DollarSign className="h-6 w-6 text-teal-600" />
              Cost Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              ReliefGrid is designed to run on serverless and managed cloud tiers (AWS Amplify Hosting and managed database) to keep baseline operational costs minimal during standby periods and scale automatically during disaster response events.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

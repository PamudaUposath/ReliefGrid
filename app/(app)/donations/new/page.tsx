'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, CheckCircle2, PackagePlus } from 'lucide-react'

export default function NewDonationPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Food & Water')
  const [quantity, setQuantity] = useState('')
  const [location, setLocation] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim() && quantity.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/donations" className="flex items-center gap-1.5">
            <ArrowLeft className="h-4 w-4" />
            Back to Donations
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PackagePlus className="h-5 w-5 text-teal-600" />
            Pledge New Donation
          </CardTitle>
          <CardDescription>
            Register available relief supplies so they can be matched with verified community needs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
              <div>
                <h3 className="font-semibold text-base">Donation Pledge Recorded</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {title} ({quantity}) has been queued for matching.
                </p>
              </div>
              <div className="flex justify-center gap-3">
                <Button variant="outline" onClick={() => router.push('/donations')}>
                  View Donations
                </Button>
                <Button onClick={() => { setTitle(''); setQuantity(''); setLocation(''); setSubmitted(false) }}>
                  Add Another
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Item Description</Label>
                <Input
                  id="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Bottled Drinking Water (1L packs)"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
                  >
                    <option value="Food & Water">Food &amp; Water</option>
                    <option value="Medical Supplies">Medical Supplies</option>
                    <option value="Shelter & Bedding">Shelter &amp; Bedding</option>
                    <option value="Hygiene Kits">Hygiene Kits</option>
                    <option value="Clothing">Clothing</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 200 units"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Pickup / Drop-off Location</Label>
                <Input
                  id="location"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Colombo 07 Hub"
                />
              </div>
              <Button type="submit" className="w-full">
                Submit Donation Pledge
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

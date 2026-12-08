'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Settings, CheckCircle2 } from 'lucide-react'

export default function SettingsPage() {
  const [orgName, setOrgName] = useState('ReliefGrid Demo Coordinator')
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Settings className="h-6 w-6 text-teal-600" />
          Settings
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your profile, notification preferences, and workspace settings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Profile &amp; Organization</CardTitle>
          <CardDescription>Update how your account appears on relief coordination logs.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="orgName">Display Name</Label>
              <Input
                id="orgName"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit">Save Changes</Button>
              {saved && (
                <span className="text-sm text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  Saved
                </span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

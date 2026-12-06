'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2, ArrowLeft, Save, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  RESOURCE_CATEGORIES, MEASUREMENT_UNITS, PRIORITY_LEVELS, SRI_LANKA_DISTRICTS,
} from '@/lib/constants'
import { generateRef, generateId } from '@/lib/utils'
import { saveDraft, queueSync } from '@/lib/offline-db'
import Link from 'next/link'

const requestItemSchema = z.object({
  category: z.string().min(1, 'Category required'),
  description: z.string().min(3, 'Description required').max(200),
  quantity_requested: z.coerce.number().positive('Must be greater than 0').max(999999),
  unit: z.string().min(1, 'Unit required'),
  notes: z.string().max(500).optional(),
})

const requestSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(200),
  community_name: z.string().min(2, 'Community name required').max(100),
  district: z.string().min(1, 'District required'),
  household_count: z.coerce.number().int().positive('Must be at least 1'),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  required_date: z.string().optional(),
  description: z.string().max(2000).optional(),
  items: z.array(requestItemSchema).min(1, 'At least one resource item required'),
})

type RequestFormValues = z.infer<typeof requestSchema>

export default function NewRequestPage() {
  const router = useRouter()
  const [submitted, setSubmitted] = useState(false)
  const [savedRef, setSavedRef] = useState('')
  const [isSavingDraft, setIsSavingDraft] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      priority: 'medium',
      items: [{ category: '', description: '', quantity_requested: 1, unit: 'pack' }],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'items' })

  const onSubmit = async (data: RequestFormValues) => {
    const ref = generateRef()
    setSavedRef(ref)

    // Queue for sync (would call API when online)
    try {
      await queueSync({
        id: generateId(),
        type: 'resource_request',
        payload: { ...data, reference: ref, status: 'submitted' },
        created_at: new Date().toISOString(),
        attempts: 0,
        idempotency_key: `req-${ref}`,
      })
    } catch {
      // If IndexedDB unavailable, continue anyway
    }

    setSubmitted(true)
  }

  const handleSaveDraft = async () => {
    setIsSavingDraft(true)
    const values = watch()
    const draftId = generateId()
    try {
      await saveDraft({
        id: draftId,
        type: 'resource_request',
        data: values as unknown as Record<string, unknown>,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        idempotency_key: `draft-${draftId}`,
      })
    } catch {
      // Silently handle if offline DB unavailable
    }
    setIsSavingDraft(false)
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-12 space-y-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mx-auto">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
        </div>
        <h2 className="text-xl font-bold">Request Submitted</h2>
        <p className="text-muted-foreground text-sm">
          Your resource request has been queued for submission.
          Reference: <code className="bg-muted px-1.5 py-0.5 rounded font-medium">{savedRef}</code>
        </p>
        <div className="flex gap-3 justify-center">
          <Button variant="outline" asChild>
            <Link href="/requests">View All Requests</Link>
          </Button>
          <Button onClick={() => { setSubmitted(false); setSavedRef('') }}>
            Submit Another
          </Button>
        </div>
        <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-700">
          <strong>Demo mode:</strong> Request queued in sync queue. In production, this would submit to the Amplify backend.
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/requests"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">New Resource Request</h1>
          <p className="text-sm text-muted-foreground">Submit a community resource request for coordinator review.</p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-800">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
        <span>
          Requests require coordinator verification before resources can be allocated.
          Provide accurate information — false requests harm communities with real needs.
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {/* Basic info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Request Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title">Request Title *</Label>
              <Input id="title" placeholder="e.g. Emergency food supplies for flood-affected families" {...register('title')} error={errors.title?.message} />
              {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="community_name">Community / Organisation *</Label>
                <Input id="community_name" placeholder="e.g. Kalutara Riverside Community" {...register('community_name')} error={errors.community_name?.message} />
                {errors.community_name && <p className="text-xs text-destructive">{errors.community_name.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label>District *</Label>
                <Select onValueChange={(v) => setValue('district', v)}>
                  <SelectTrigger><SelectValue placeholder="Select district" /></SelectTrigger>
                  <SelectContent>
                    {SRI_LANKA_DISTRICTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
                {errors.district && <p className="text-xs text-destructive">{errors.district.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="household_count">Household Count *</Label>
                <Input id="household_count" type="number" min={1} {...register('household_count')} error={errors.household_count?.message} />
                {errors.household_count && <p className="text-xs text-destructive">{errors.household_count.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label>Priority *</Label>
                <Select defaultValue="medium" onValueChange={(v) => setValue('priority', v as 'low' | 'medium' | 'high' | 'critical')}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {PRIORITY_LEVELS.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="required_date">Required By</Label>
                <Input id="required_date" type="date" {...register('required_date')} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                placeholder="Provide context about the situation and why these resources are needed…"
                {...register('description')}
              />
            </div>
          </CardContent>
        </Card>

        {/* Resource items */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Resource Items *</CardTitle>
            <CardDescription>Add each type of resource needed separately.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="rounded-xl border border-border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground">Item {index + 1}</span>
                  {fields.length > 1 && (
                    <Button type="button" variant="ghost" size="icon-sm" onClick={() => remove(index)} className="text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Category *</Label>
                    <Select onValueChange={(v) => setValue(`items.${index}.category`, v)}>
                      <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                      <SelectContent>
                        {RESOURCE_CATEGORIES.map((c) => (
                          <SelectItem key={c.value} value={c.value}>{c.icon} {c.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.items?.[index]?.category && (
                      <p className="text-xs text-destructive">{errors.items[index].category?.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label>Description *</Label>
                    <Input placeholder="e.g. Rice and dry rations family packs" {...register(`items.${index}.description`)} />
                    {errors.items?.[index]?.description && (
                      <p className="text-xs text-destructive">{errors.items[index].description?.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Quantity *</Label>
                    <Input type="number" min={1} {...register(`items.${index}.quantity_requested`)} />
                    {errors.items?.[index]?.quantity_requested && (
                      <p className="text-xs text-destructive">{errors.items[index].quantity_requested?.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label>Unit *</Label>
                    <Select defaultValue="pack" onValueChange={(v) => setValue(`items.${index}.unit`, v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {MEASUREMENT_UNITS.map((u) => <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            ))}

            {errors.items && typeof errors.items === 'object' && 'message' in errors.items && (
              <p className="text-xs text-destructive">{(errors.items as { message?: string }).message}</p>
            )}

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => append({ category: '', description: '', quantity_requested: 1, unit: 'pack' })}
            >
              <Plus className="h-4 w-4" />
              Add Resource Item
            </Button>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleSaveDraft}
            loading={isSavingDraft}
          >
            <Save className="h-4 w-4" />
            Save Draft
          </Button>
          <Button type="submit" className="flex-1" loading={isSubmitting}>
            Submit Request
          </Button>
        </div>
      </form>
    </div>
  )
}

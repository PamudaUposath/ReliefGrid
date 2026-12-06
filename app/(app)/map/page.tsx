'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  Map as MapIcon,
  List,
  Filter,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  Info,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { DEMO_REGIONAL_SHORTAGES, DEMO_REQUESTS } from '@/lib/demo-data'
import { RESOURCE_CATEGORIES, PRIORITY_LEVELS, DISTRICT_COORDINATES, SRI_LANKA_DISTRICTS } from '@/lib/constants'
import { formatNumber, calculatePercentage } from '@/lib/utils'
import type { ResourceCategory } from '@/types'

// MapLibre is loaded client-side only
export default function MapPage() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [mapReady, setMapReady] = useState(false)
  const [mapError, setMapError] = useState(false)
  const [view, setView] = useState<'map' | 'list'>('map')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')

  const filteredShortages = DEMO_REGIONAL_SHORTAGES.filter((s) => {
    if (categoryFilter !== 'all' && s.category !== categoryFilter) return false
    if (priorityFilter !== 'all' && s.priority_level !== priorityFilter) return false
    return true
  })

  useEffect(() => {
    if (!mapRef.current || view !== 'map') return

    let mapInstance: unknown

    const initMap = async () => {
      try {
        const maplibregl = (await import('maplibre-gl')).default
        await import('maplibre-gl/dist/maplibre-gl.css')

        mapInstance = new maplibregl.Map({
          container: mapRef.current!,
          style: {
            version: 8,
            sources: {
              'osm-tiles': {
                type: 'raster',
                tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
                tileSize: 256,
                attribution:
                  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxzoom: 19,
              },
            },
            layers: [
              {
                id: 'osm-tiles',
                type: 'raster',
                source: 'osm-tiles',
                minzoom: 0,
                maxzoom: 19,
              },
            ],
          },
          center: [80.7, 7.8],
          zoom: 7,
        })

        const map = mapInstance as InstanceType<typeof maplibregl.Map>

        map.on('load', () => {
          setMapReady(true)

          // Add markers for each shortage
          filteredShortages.forEach((shortage) => {
            const coords = DISTRICT_COORDINATES[shortage.district]
            if (!coords) return

            const catConf = RESOURCE_CATEGORIES.find((c) => c.value === shortage.category)
            const priorityConf = PRIORITY_LEVELS.find((p) => p.value === shortage.priority_level)

            const colourMap: Record<string, string> = {
              critical: '#dc2626',
              high: '#ea580c',
              medium: '#d97706',
              low: '#16a34a',
            }
            const colour = colourMap[shortage.priority_level] || '#6b7280'

            const el = document.createElement('div')
            el.className = 'map-marker'
            el.style.cssText = `
              width: 32px;
              height: 32px;
              border-radius: 50%;
              background: ${colour};
              border: 3px solid white;
              box-shadow: 0 2px 8px rgba(0,0,0,0.3);
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 14px;
              transition: transform 0.15s;
            `
            el.textContent = catConf?.icon || '📦'
            el.onmouseenter = () => { el.style.transform = 'scale(1.2)' }
            el.onmouseleave = () => { el.style.transform = 'scale(1)' }

            const popup = new maplibregl.Popup({ offset: 20 }).setHTML(`
              <div style="font-family: system-ui; min-width: 180px;">
                <div style="font-weight: 600; margin-bottom: 4px;">${shortage.district}</div>
                <div style="font-size: 12px; color: #666; margin-bottom: 8px;">${catConf?.label}</div>
                <div style="font-size: 12px; display: flex; justify-content: space-between; margin-bottom: 2px;">
                  <span>Requested:</span>
                  <strong>${shortage.total_requested}</strong>
                </div>
                <div style="font-size: 12px; display: flex; justify-content: space-between; margin-bottom: 2px;">
                  <span>Allocated:</span>
                  <strong style="color: #0d9488;">${shortage.total_allocated}</strong>
                </div>
                <div style="font-size: 12px; display: flex; justify-content: space-between; margin-bottom: 8px;">
                  <span>Shortage:</span>
                  <strong style="color: ${colour};">${shortage.shortage}</strong>
                </div>
                <div style="font-size: 11px; color: #999;">⚠️ Synthetic demo data</div>
              </div>
            `)

            new maplibregl.Marker({ element: el })
              .setLngLat([coords.lng, coords.lat])
              .setPopup(popup)
              .addTo(map)
          })
        })

        map.on('error', () => setMapError(true))
      } catch {
        setMapError(true)
      }
    }

    initMap()

    return () => {
      if (mapInstance) {
        (mapInstance as { remove: () => void }).remove()
      }
    }
  }, [view, filteredShortages])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <MapIcon className="h-6 w-6 text-teal-600" />
            Resource Gap Radar
          </h1>
          <p className="text-sm text-muted-foreground">
            Regional shortages, available resources and allocation status
          </p>
        </div>

        <div className="flex gap-2">
          <div className="flex border border-border rounded-lg overflow-hidden">
            <Button
              variant={view === 'map' ? 'default' : 'ghost'}
              size="sm"
              className="rounded-none"
              onClick={() => setView('map')}
            >
              <MapIcon className="h-4 w-4" />
              Map
            </Button>
            <Button
              variant={view === 'list' ? 'default' : 'ghost'}
              size="sm"
              className="rounded-none"
              onClick={() => setView('list')}
            >
              <List className="h-4 w-4" />
              List
            </Button>
          </div>
        </div>
      </div>

      {/* Demo banner */}
      <div className="flex items-center gap-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-800">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
        <span className="font-medium">DEMO DATA</span>
        <span>— Map shows synthetic shortages for demonstration. Not a real emergency alert.</span>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {RESOURCE_CATEGORIES.map((c) => (
              <SelectItem key={c.value} value={c.value}>{c.icon} {c.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-[130px]">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            {PRIORITY_LEVELS.map((p) => (
              <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Map / List view */}
      {view === 'map' ? (
        <div className="relative rounded-xl overflow-hidden border border-border" style={{ height: '500px' }}>
          <div ref={mapRef} className="w-full h-full" />

          {!mapReady && !mapError && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
              <div className="flex flex-col items-center gap-3">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <p className="text-sm text-muted-foreground">Loading map…</p>
              </div>
            </div>
          )}

          {mapError && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted/80">
              <div className="text-center p-6">
                <MapIcon className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="font-medium mb-1">Map unavailable</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Map tiles could not be loaded. Use the list view instead.
                </p>
                <Button variant="outline" onClick={() => setView('list')}>
                  <List className="h-4 w-4" />
                  Switch to List View
                </Button>
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="absolute bottom-4 right-4 rounded-lg bg-background/95 border border-border p-3 text-xs shadow-lg">
            <p className="font-semibold mb-2">Priority Legend</p>
            {[
              { colour: '#dc2626', label: 'Critical' },
              { colour: '#ea580c', label: 'High' },
              { colour: '#d97706', label: 'Medium' },
              { colour: '#16a34a', label: 'Low' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 mb-1">
                <div
                  className="h-3 w-3 rounded-full border border-white"
                  style={{ background: item.colour }}
                />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* List view — accessible alternative */
        <div className="space-y-3">
          {filteredShortages.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-3" />
                <p className="font-medium">No shortages match your filters</p>
              </CardContent>
            </Card>
          ) : (
            filteredShortages.map((shortage) => {
              const catConf = RESOURCE_CATEGORIES.find((c) => c.value === shortage.category)
              const pct = shortage.fulfilment_percentage

              return (
                <Card key={`${shortage.district}-${shortage.category}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <span className="font-semibold">{shortage.district}</span>
                          <span className="text-sm text-muted-foreground">
                            {catConf?.icon} {catConf?.label}
                          </span>
                          <Badge
                            variant={
                              shortage.priority_level === 'critical'
                                ? 'danger'
                                : shortage.priority_level === 'high'
                                ? 'warning'
                                : 'neutral'
                            }
                          >
                            {shortage.priority_level}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-sm mb-3">
                          <div>
                            <div className="text-muted-foreground text-xs">Requested</div>
                            <div className="font-semibold">{shortage.total_requested}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs">Allocated</div>
                            <div className="font-semibold text-teal-600">{shortage.total_allocated}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs">Shortage</div>
                            <div className="font-semibold text-red-600">{shortage.shortage}</div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Fulfilment</span>
                            <span>{pct}%</span>
                          </div>
                          <Progress
                            value={pct}
                            className="h-2"
                            indicatorClassName={
                              pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-teal-500' : pct >= 20 ? 'bg-amber-500' : 'bg-red-500'
                            }
                          />
                        </div>
                      </div>

                      {shortage.total_allocated === 0 && (
                        <div className="flex items-center gap-1 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2 py-1 rounded-lg">
                          <TrendingDown className="h-3 w-3" />
                          No compatible donation
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>
      )}

      {/* Actionable suggestions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Info className="h-4 w-4 text-blue-600" />
            Actionable Suggestions (Demo)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <span>Kalutara district has 600 outstanding water bottles with no compatible donation offer. Donors are needed.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Hambantota hygiene kits are 59% fulfilled — 35 more sets would complete this request.</span>
            </li>
            <li className="flex items-start gap-2">
              <TrendingDown className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <span>Ampara school supplies (90 sets) have been unallocated for 1 day. Coordinator review recommended.</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

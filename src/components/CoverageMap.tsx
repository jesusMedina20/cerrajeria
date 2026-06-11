'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import L from 'leaflet'

// Fix Leaflet default icon issue with bundlers
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl })

const caracasCenter: [number, number] = [10.488, -66.879]
const defaultZoom = 11

const coverageZones = [
  { name: 'Las Mercedes', pos: [10.484, -66.849] as [number, number] },
  { name: 'La Castellana', pos: [10.494, -66.857] as [number, number] },
  { name: 'Altamira', pos: [10.500, -66.839] as [number, number] },
  { name: 'El Cafetal', pos: [10.470, -66.810] as [number, number] },
  { name: 'Prados del Este', pos: [10.455, -66.830] as [number, number] },
  { name: 'Los Palos Grandes', pos: [10.508, -66.845] as [number, number] },
  { name: 'Petare', pos: [10.480, -66.805] as [number, number] },
  { name: 'El Hatillo', pos: [10.430, -66.830] as [number, number] },
  { name: 'Santa Eduvigis', pos: [10.509, -66.822] as [number, number] },
  { name: 'San Bernardino', pos: [10.514, -66.886] as [number, number] },
  { name: 'La Florida', pos: [10.505, -66.875] as [number, number] },
  { name: 'Bello Monte', pos: [10.476, -66.860] as [number, number] },
  { name: 'Los Dos Caminos', pos: [10.498, -66.828] as [number, number] },
  { name: 'El Marqués', pos: [10.485, -66.818] as [number, number] },
  { name: 'Macaracuay', pos: [10.467, -66.799] as [number, number] },
  { name: 'Sarría', pos: [10.528, -66.895] as [number, number] },
  { name: 'Chacao', pos: [10.496, -66.845] as [number, number] },
  { name: 'La Urbina', pos: [10.508, -66.810] as [number, number] },
]

export default function CoverageMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (mapInstanceRef.current || !mapRef.current) return

    const map = L.map(mapRef.current, {
      center: caracasCenter,
      zoom: defaultZoom,
      zoomControl: true,
      scrollWheelZoom: true,
    })

    // Dark premium tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)

    // Custom markers
    const icon = L.divIcon({
      className: '',
      html: `<div style="
        width: 14px; height: 14px;
        background: #1b2a4a;
        border: 3px solid #c4953a;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.25);
      "></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
      popupAnchor: [0, -10],
    })

    coverageZones.forEach((zone) => {
      const marker = L.marker(zone.pos, { icon }).addTo(map)
      marker.bindPopup(
        `<div style="font-family:'DM Sans',sans-serif;font-size:13px;font-weight:600;color:#1b2a4a">
          ${zone.name}
        </div>`,
        { closeButton: false }
      )
    })

    // Coverage radius circle
    L.circle(caracasCenter, {
      radius: 12000,
      color: '#c4953a',
      fillColor: '#c4953a',
      fillOpacity: 0.06,
      weight: 1.5,
      dashArray: '6 8',
    }).addTo(map)

    mapInstanceRef.current = map

    // Fix map render on mount
    setTimeout(() => map.invalidateSize(), 100)

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  return (
    <section className="py-16 md:py-20 bg-navy-50/40">
      <div className="mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-display text-navy-900 tracking-tight">
            Nuestra zona de{' '}
            <span className="text-amber-600">cobertura</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-navy-400">
            Llegamos a cualquier punto del Área Metropolitana de Caracas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="overflow-hidden rounded-2xl shadow-lg border border-navy-100"
        >
          <div ref={mapRef} className="h-[280px] md:h-[380px] w-full" />
        </motion.div>

        <p className="mt-4 text-center text-xs text-navy-400">
          Haz clic en los marcadores para ver el nombre de cada zona.
        </p>
      </div>
    </section>
  )
}

'use client'

import dynamic from 'next/dynamic'
import SectorBreakdown from './SectorBreakdown'

const MapView = dynamic(() => import('./MapView'), {
  ssr: false
})

export default function Dashboard() {
  const mockSectors = [
    { sector: 'Machinery', value: 450 },
    { sector: 'Energy', value: 300 },
    { sector: 'Agriculture', value: 180 },
    { sector: 'Technology', value: 500 },
    { sector: 'Automobiles', value: 350 },
  ]

  return (
    <div className="flex h-screen">

      <div className="w-80 bg-white shadow-md p-4 overflow-y-auto">
        <h1 className="text-xl font-semibold mb-4">
          Global Trade Dashboard
        </h1>

        <SectorBreakdown
          title="Exports by Sector"
          data={mockSectors}
        />
      </div>

      <div className="flex-1">
        <MapView />
      </div>

    </div>
  )
}
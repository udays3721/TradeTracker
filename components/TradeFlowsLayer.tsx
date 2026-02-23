'use client'

import { useEffect } from 'react'
import * as d3 from 'd3'
import { useMap } from 'react-leaflet'
import { TradeFlow } from '@/types/trade'

interface Props {
  flows: TradeFlow[]
}

export default function TradeFlowsLayer({ flows }: Props) {
  const map = useMap()

  useEffect(() => {
    const svg = d3
      .select(map.getPanes().overlayPane)
      .append('svg')
      .attr('class', 'leaflet-zoom-hide')

    const g = svg.append('g')

    function update() {
      const bounds = map.getBounds()
      const topLeft = map.latLngToLayerPoint(bounds.getNorthWest())
      const bottomRight = map.latLngToLayerPoint(bounds.getSouthEast())

      svg
        .attr('width', bottomRight.x - topLeft.x)
        .attr('height', bottomRight.y - topLeft.y)
        .style('left', `${topLeft.x}px`)
        .style('top', `${topLeft.y}px`)

      g.attr('transform', `translate(${-topLeft.x},${-topLeft.y})`)

      const scale = d3.scaleLinear()
        .domain([0, d3.max(flows, d => d.value) || 1])
        .range([1, 10])

      const paths = g.selectAll('path').data(flows)

      paths.enter()
        .append('path')
        .merge(paths as any)
        .attr('d', d => {
          const fromPoint = map.latLngToLayerPoint([d.from.lat, d.from.lng])
          const toPoint = map.latLngToLayerPoint([d.to.lat, d.to.lng])

          const dx = toPoint.x - fromPoint.x
          const dy = toPoint.y - fromPoint.y
          const dr = Math.sqrt(dx * dx + dy * dy) * 0.5

          return `
            M ${fromPoint.x},${fromPoint.y}
            Q ${fromPoint.x + dx / 2},${fromPoint.y - dr}
              ${toPoint.x},${toPoint.y}
          `
        })
        .attr('stroke', d => d.type === 'export' ? '#22c55e' : '#3b82f6')
        .attr('stroke-width', d => scale(d.value))
        .attr('fill', 'none')
        .attr('opacity', 0.7)

      paths.exit().remove()
    }

    map.on('moveend', update)
    update()

    return () => {
      map.off('moveend', update)
      svg.remove()
    }
  }, [flows, map])

  return null
}
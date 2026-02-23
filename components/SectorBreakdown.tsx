'use client'

import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { SectorData } from '@/types/sector'

interface Props {
  data: SectorData[]
  title: string
}

export default function SectorBreakdown({ data, title }: Props) {
  const ref = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    if (!ref.current) return

    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()

    const width = 300
    const height = 250
    const margin = { top: 20, right: 20, bottom: 30, left: 100 }

    const x = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.value) || 1])
      .range([0, width - margin.left - margin.right])

    const y = d3.scaleBand()
      .domain(data.map(d => d.sector))
      .range([0, height - margin.top - margin.bottom])
      .padding(0.2)

    const g = svg
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    g.selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('y', d => y(d.sector)!)
      .attr('width', d => x(d.value))
      .attr('height', y.bandwidth())
      .attr('fill', '#3b82f6')
      .attr('opacity', 0.8)

    g.selectAll('text.labels')
      .data(data)
      .enter()
      .append('text')
      .attr('class', 'labels')
      .attr('x', d => x(d.value) + 5)
      .attr('y', d => y(d.sector)! + y.bandwidth() / 2)
      .attr('dy', '.35em')
      .text(d => d.value.toString())
      .style('font-size', '10px')

    g.append('g')
      .call(d3.axisLeft(y))
      .selectAll('text')
      .style('font-size', '10px')

  }, [data])

  return (
    <div>
      <h2 className="text-md font-semibold mb-2">{title}</h2>
      <svg ref={ref}></svg>
    </div>
  )
}
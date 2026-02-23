export interface TradeFlow {
  from: {
    name: string
    lat: number
    lng: number
  }
  to: {
    name: string
    lat: number
    lng: number
  }
  value: number
  type: 'export' | 'import'
}
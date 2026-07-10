import portfolioData from '../data/portfolio.json';
import type { PortfolioData, HoldingWithMetrics, SectorAllocation, AccountGroup, Holding, Transaction } from '../types';

const SECTOR_COLORS: Record<string, string> = {
  Technology: '#059A83',
  Automotive: '#7B79C9',
  Healthcare: '#00B6DF',
  Finance: '#F2C891',
  Entertainment: '#10AE17',
  Other: '#92A29F',
}

const waitTime = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

const isHoldingActive = (holding: Holding) => holding.shares > 0

const hasCurrentPrice = (holding: Holding) => holding.currentPrice > 0

export const computeHoldingMetrics = (holding: Holding): HoldingWithMetrics => {
  const missingPrice = !hasCurrentPrice(holding)
  const invested = holding.shares * holding.avgCost
  const currentValue = missingPrice ? 0 : holding.shares * holding.currentPrice
  const gainLossAmount = currentValue - invested
  const gainLossPercent = missingPrice || invested === 0 ? 0 : (gainLossAmount / invested) * 100

  return {
    ...holding,
    currentValue,
    gainLossAmount,
    gainLossPercent,
    priceUnavailable: missingPrice,
  }
}

export const fetchPortfolioData = async (): Promise<PortfolioData> => {
  await waitTime(800)
  return portfolioData as PortfolioData
}

export const fetchHoldings = async (): Promise<HoldingWithMetrics[]> => {
  await waitTime(600)
  return (portfolioData.holdings as Holding[])
    .filter(isHoldingActive)
    .map(computeHoldingMetrics)
}

export const fetchSectorAllocation = async (): Promise<SectorAllocation[]> => {
  await waitTime(500)

  const holdings = (portfolioData.holdings as Holding[]).filter((holding) => isHoldingActive(holding) && hasCurrentPrice(holding))

  const totalsBySector: Record<string, number> = {}
  let totalValue = 0

  holdings.forEach((h) => {
    const value = h.shares * h.currentPrice
    totalsBySector[h.sector] = (totalsBySector[h.sector] ?? 0) + value
    totalValue += value
  })

  return Object.entries(totalsBySector).map(([sector, value]) => ({
    sector,
    value,
    percentage: totalValue ? (value / totalValue) * 100 : 0,
    color: SECTOR_COLORS[sector] ?? SECTOR_COLORS.Other,
  }))
}

export const fetchAccountGroups = async (): Promise<AccountGroup[]> => {
  await waitTime(500)

  const holdings = (portfolioData.holdings as Holding[]).filter(isHoldingActive)

  const groups: Record<string, { positions: number; totalValue: number }> = {}

  holdings.forEach((holding) => {
    const value = hasCurrentPrice(holding) ? holding.shares * holding.currentPrice : 0
    if (!groups[holding.sector]) {
      groups[holding.sector] = { positions: 0, totalValue: 0 }
    }
    groups[holding.sector].positions += 1
    groups[holding.sector].totalValue += value
  })

  return Object.entries(groups).map(([sector, group]) => ({
    sector,
    positions: group.positions,
    totalValue: group.totalValue,
    color: SECTOR_COLORS[sector] ?? SECTOR_COLORS.Other,
  }))
}

export const fetchTransactions = async (): Promise<Transaction[]> => {
  await waitTime(600)
  return portfolioData.transactions as Transaction[]
}

export interface NetWorthResult {
  value: number
  invested: number
  gainLoss: number
  gainLossPercent: number
  history: { label: string; value: number }[]
}

const buildHistory = (invested: number, currentValue: number) => {
  const points = 12
  const variations = [0, 0.04, -0.02, 0.06, 0.03, 0.09, 0.05, 0.11, 0.08, 0.14, 0.12, 0]
  const difference = currentValue - invested

  return Array.from({ length: points }, (_, i) => {
    const progress = i / (points - 1)
    const base = invested + difference * progress
    const adjustment = i === points - 1 ? 0 : difference * variations[i]
    return {
      label: String(i + 1),
      value: Math.round((base + adjustment) * 100) / 100,
    }
  })
}

export const fetchNetWorth = async (): Promise<NetWorthResult> => {
  await waitTime(400)

  const holdings = (portfolioData.holdings as Holding[]).filter(
    (h) => isHoldingActive(h) && hasCurrentPrice(h)
  )

  const currentValue = holdings.reduce((total, h) => total + h.shares * h.currentPrice, 0)
  const invested = holdings.reduce((total, h) => total + h.shares * h.avgCost, 0)
  const gainLoss = currentValue - invested
  const gainLossPercent = invested > 0 ? (gainLoss / invested) * 100 : 0

  return {
    value: currentValue,
    invested,
    gainLoss,
    gainLossPercent,
    history: buildHistory(invested, currentValue),
  }
}
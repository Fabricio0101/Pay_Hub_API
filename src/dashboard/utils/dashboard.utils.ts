import { DashboardPeriod } from '../enums/dashboard-period.enum';
import { GrowthTrend } from '../enums/growth-trend.enum';

export interface PeriodRange {
  currentStart: Date;
  currentEnd: Date;
  previousStart: Date;
  previousEnd: Date;
}

/**
 * Calcula as datas de início e fim dos períodos atual e anterior com base no enum.
 * Períodos usam timezone local; previous = mesmo tamanho imediatamente antes.
 */
export const calculatePeriods = (period: DashboardPeriod): PeriodRange => {
  const now = new Date();
  const currentEnd = new Date(now);
  currentEnd.setHours(23, 59, 59, 999);

  let currentStart: Date;
  let previousStart: Date;
  let previousEnd: Date;

  switch (period) {
    case DashboardPeriod.TODAY: {
      currentStart = new Date(now);
      currentStart.setHours(0, 0, 0, 0);
      previousEnd = new Date(currentStart);
      previousEnd.setMilliseconds(-1);
      previousStart = new Date(previousEnd);
      previousStart.setHours(0, 0, 0, 0);
      break;
    }
    case DashboardPeriod.WEEK: {
      const day = now.getDay();
      const diff = now.getDate() - day + (day === 0 ? -6 : 1);
      currentStart = new Date(now.getFullYear(), now.getMonth(), diff, 0, 0, 0, 0);
      previousEnd = new Date(currentStart);
      previousEnd.setMilliseconds(-1);
      previousStart = new Date(previousEnd);
      previousStart.setDate(previousStart.getDate() - 6);
      previousStart.setHours(0, 0, 0, 0);
      break;
    }
    case DashboardPeriod.MONTH: {
      currentStart = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
      previousEnd = new Date(currentStart);
      previousEnd.setMilliseconds(-1);
      previousStart = new Date(previousEnd.getFullYear(), previousEnd.getMonth(), 1, 0, 0, 0, 0);
      break;
    }
    case DashboardPeriod.QUARTER: {
      const q = Math.floor(now.getMonth() / 3) + 1;
      const qStartMonth = (q - 1) * 3;
      currentStart = new Date(now.getFullYear(), qStartMonth, 1, 0, 0, 0, 0);
      previousEnd = new Date(currentStart);
      previousEnd.setMilliseconds(-1);
      previousStart = new Date(previousEnd.getFullYear(), previousEnd.getMonth() - 2, 1, 0, 0, 0, 0);
      break;
    }
    case DashboardPeriod.YEAR: {
      currentStart = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
      previousEnd = new Date(currentStart);
      previousEnd.setMilliseconds(-1);
      previousStart = new Date(previousEnd.getFullYear(), 0, 1, 0, 0, 0, 0);
      break;
    }
    case DashboardPeriod.ALL_TIME: {
      currentStart = new Date(0);
      previousEnd = new Date(0);
      previousStart = new Date(0);
      break;
    }
    default: {
      const _exhaustive: never = period;
      throw new Error(`Invalid period: ${_exhaustive}`);
    }
  }

  return {
    currentStart,
    currentEnd,
    previousStart,
    previousEnd,
  };
};

export interface GrowthResult {
  percentage: number;
  trend: GrowthTrend;
}

/**
 * Calcula percentual de crescimento e tendência.
 * Fórmula: ((current - previous) / previous) * 100
 * previous = 0 trata como STABLE e percentage = 0.
 */
export const calculateGrowth = (current: number, previous: number): GrowthResult => {
  const percentage =
    previous === 0 ? 0 : Number((((current - previous) / previous) * 100).toFixed(2));

  let trend: GrowthTrend = GrowthTrend.STABLE;
  if (percentage > 0) trend = GrowthTrend.UP;
  else if (percentage < 0) trend = GrowthTrend.DOWN;

  return { percentage, trend };
};

import { calculatePeriods, calculateGrowth } from './dashboard.utils';
import { DashboardPeriod } from '../enums/dashboard-period.enum';
import { GrowthTrend } from '../enums/growth-trend.enum';

describe('calculatePeriods', () => {
  it('returns currentStart, currentEnd, previousStart, previousEnd for each period', () => {
    expect(calculatePeriods(DashboardPeriod.TODAY)).toMatchObject({
      currentStart: expect.any(Date),
      currentEnd: expect.any(Date),
      previousStart: expect.any(Date),
      previousEnd: expect.any(Date),
    });
    expect(calculatePeriods(DashboardPeriod.WEEK)).toMatchObject({
      currentStart: expect.any(Date),
      currentEnd: expect.any(Date),
      previousStart: expect.any(Date),
      previousEnd: expect.any(Date),
    });
    expect(calculatePeriods(DashboardPeriod.MONTH)).toMatchObject({
      currentStart: expect.any(Date),
      currentEnd: expect.any(Date),
      previousStart: expect.any(Date),
      previousEnd: expect.any(Date),
    });
    expect(calculatePeriods(DashboardPeriod.YEAR)).toMatchObject({
      currentStart: expect.any(Date),
      currentEnd: expect.any(Date),
      previousStart: expect.any(Date),
      previousEnd: expect.any(Date),
    });
  });

  it('ALL_TIME: previous ranges are epoch', () => {
    const r = calculatePeriods(DashboardPeriod.ALL_TIME);
    expect(r.currentStart.getTime()).toBe(0);
    expect(r.previousStart.getTime()).toBe(0);
    expect(r.previousEnd.getTime()).toBe(0);
  });
});

describe('calculateGrowth', () => {
  it('previous 0: percentage 0, trend STABLE', () => {
    const r = calculateGrowth(100, 0);
    expect(r.percentage).toBe(0);
    expect(r.trend).toBe(GrowthTrend.STABLE);
  });

  it('current > previous: positive percentage, UP', () => {
    const r = calculateGrowth(150, 100);
    expect(r.percentage).toBe(50);
    expect(r.trend).toBe(GrowthTrend.UP);
  });

  it('current < previous: negative percentage, DOWN', () => {
    const r = calculateGrowth(50, 100);
    expect(r.percentage).toBe(-50);
    expect(r.trend).toBe(GrowthTrend.DOWN);
  });

  it('current === previous: 0, STABLE', () => {
    const r = calculateGrowth(100, 100);
    expect(r.percentage).toBe(0);
    expect(r.trend).toBe(GrowthTrend.STABLE);
  });

  it('rounds percentage to 2 decimals', () => {
    const r = calculateGrowth(33.33, 100);
    expect(r.percentage).toBe(-66.67);
    expect(r.trend).toBe(GrowthTrend.DOWN);
  });
});

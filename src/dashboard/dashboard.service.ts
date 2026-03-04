import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  DashboardPeriod,
  HistoryGroupBy,
  GrowthTrend,
} from './enums';
import { calculatePeriods, calculateGrowth } from './utils/dashboard.utils';
import type { DashboardStats } from './dto/dashboard-stats.model';
import type { RevenueStats } from './dto/revenue-stats.model';
import type { SalesStats } from './dto/sales-stats.model';
import type { ClientStats } from './dto/client-stats.model';
import type { ProductStats } from './dto/product-stats.model';
import type { SalesHistoryData } from './dto/sales-history-data.model';

const PAID_STATUS = 'PAID';
const MAX_DATE_RANGE_DAYS = 365;

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async assertOrganizationAccess(
    organizationId: string,
    userOrganizationId: string,
  ): Promise<void> {
    if (userOrganizationId !== organizationId) {
      throw new ForbiddenException('Sem permissão para acessar esta organização');
    }
    const org = await this.prisma.organization.findUnique({
      where: { id: organizationId },
    });
    if (!org) {
      throw new NotFoundException('ORGANIZATION_NOT_FOUND');
    }
  }

  async getTotalRevenue(organizationId: string): Promise<number> {
    const r = await this.prisma.sale.aggregate({
      where: { organizationId, paymentStatus: PAID_STATUS },
      _sum: { total: true },
    });
    return Number(r._sum.total ?? 0);
  }

  async getPeriodRevenue(
    organizationId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<number> {
    const r = await this.prisma.sale.aggregate({
      where: {
        organizationId,
        paymentStatus: PAID_STATUS,
        paymentDate: { gte: startDate, lte: endDate },
      },
      _sum: { total: true },
    });
    return Number(r._sum.total ?? 0);
  }

  async getTotalSales(organizationId: string): Promise<number> {
    return this.prisma.sale.count({ where: { organizationId } });
  }

  async getPeriodSales(
    organizationId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<number> {
    return this.prisma.sale.count({
      where: {
        organizationId,
        createdAt: { gte: startDate, lte: endDate },
      },
    });
  }

  async getTotalClients(organizationId: string): Promise<number> {
    return this.prisma.client.count({ where: { organizationId } });
  }

  async getPeriodClients(
    organizationId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<number> {
    return this.prisma.client.count({
      where: {
        organizationId,
        createdAt: { gte: startDate, lte: endDate },
      },
    });
  }

  async getProductsStats(organizationId: string): Promise<{
    total: number;
    active: number;
    inactive: number;
  }> {
    const total = await this.prisma.product.count({
      where: { organizationId },
    });
    return { total, active: total, inactive: 0 };
  }

  async getSalesHistoryAggregated(
    organizationId: string,
    startDate: Date,
    endDate: Date,
    groupBy: HistoryGroupBy,
  ): Promise<SalesHistoryData[]> {
    type Row = {
      period_start: Date;
      revenue: string;
      sales_count: string;
      clients_count: string;
    }

    let rows: Row[];

    if (groupBy === HistoryGroupBy.DAY) {
      rows = await this.prisma.$queryRaw<Row[]>`
        WITH series AS (
          SELECT generate_series(
            date_trunc('day', ${startDate}::timestamp),
            date_trunc('day', ${endDate}::timestamp),
            '1 day'::interval
          )::timestamp AS period_start
        ),
        agg AS (
          SELECT
            date_trunc('day', s."createdAt")::timestamp AS period_start,
            COALESCE(SUM(CASE WHEN s."paymentStatus" = 'PAID' THEN s.total ELSE 0 END), 0)::float AS revenue,
            COUNT(*)::int AS sales_count,
            COUNT(DISTINCT s."clientId")::int AS clients_count
          FROM "Sale" s
          WHERE s."organizationId" = ${organizationId}
            AND s."createdAt" >= ${startDate}
            AND s."createdAt" <= ${endDate}
          GROUP BY date_trunc('day', s."createdAt")
        )
        SELECT
          series.period_start,
          COALESCE(agg.revenue::text, '0') AS revenue,
          COALESCE(agg.sales_count::text, '0') AS sales_count,
          COALESCE(agg.clients_count::text, '0') AS clients_count
        FROM series
        LEFT JOIN agg ON series.period_start = agg.period_start
        ORDER BY series.period_start ASC
      `;
    } else if (groupBy === HistoryGroupBy.WEEK) {
      rows = await this.prisma.$queryRaw<Row[]>`
        WITH series AS (
          SELECT generate_series(
            date_trunc('week', ${startDate}::timestamp),
            date_trunc('week', ${endDate}::timestamp),
            '1 week'::interval
          )::timestamp AS period_start
        ),
        agg AS (
          SELECT
            date_trunc('week', s."createdAt")::timestamp AS period_start,
            COALESCE(SUM(CASE WHEN s."paymentStatus" = 'PAID' THEN s.total ELSE 0 END), 0)::float AS revenue,
            COUNT(*)::int AS sales_count,
            COUNT(DISTINCT s."clientId")::int AS clients_count
          FROM "Sale" s
          WHERE s."organizationId" = ${organizationId}
            AND s."createdAt" >= ${startDate}
            AND s."createdAt" <= ${endDate}
          GROUP BY date_trunc('week', s."createdAt")
        )
        SELECT
          series.period_start,
          COALESCE(agg.revenue::text, '0') AS revenue,
          COALESCE(agg.sales_count::text, '0') AS sales_count,
          COALESCE(agg.clients_count::text, '0') AS clients_count
        FROM series
        LEFT JOIN agg ON series.period_start = agg.period_start
        ORDER BY series.period_start ASC
      `;
    } else {
      rows = await this.prisma.$queryRaw<Row[]>`
        WITH series AS (
          SELECT generate_series(
            date_trunc('month', ${startDate}::timestamp),
            date_trunc('month', ${endDate}::timestamp),
            '1 month'::interval
          )::timestamp AS period_start
        ),
        agg AS (
          SELECT
            date_trunc('month', s."createdAt")::timestamp AS period_start,
            COALESCE(SUM(CASE WHEN s."paymentStatus" = 'PAID' THEN s.total ELSE 0 END), 0)::float AS revenue,
            COUNT(*)::int AS sales_count,
            COUNT(DISTINCT s."clientId")::int AS clients_count
          FROM "Sale" s
          WHERE s."organizationId" = ${organizationId}
            AND s."createdAt" >= ${startDate}
            AND s."createdAt" <= ${endDate}
          GROUP BY date_trunc('month', s."createdAt")
        )
        SELECT
          series.period_start,
          COALESCE(agg.revenue::text, '0') AS revenue,
          COALESCE(agg.sales_count::text, '0') AS sales_count,
          COALESCE(agg.clients_count::text, '0') AS clients_count
        FROM series
        LEFT JOIN agg ON series.period_start = agg.period_start
        ORDER BY series.period_start ASC
      `;
    }

    return rows.map((r) => ({
      date:
        r.period_start instanceof Date
          ? r.period_start
          : new Date(r.period_start as string | number),
      revenue: Number(r.revenue),
      salesCount: Number(r.sales_count),
      clientsCount: Number(r.clients_count),
    }));
  }

  async getDashboardStats(
    organizationId: string,
    userOrganizationId: string,
    period: DashboardPeriod,
  ): Promise<DashboardStats> {
    await this.assertOrganizationAccess(organizationId, userOrganizationId);

    const ranges = calculatePeriods(period);

    const buildRevenue = async (): Promise<RevenueStats> => {
      if (period === DashboardPeriod.ALL_TIME) {
        const total = await this.getTotalRevenue(organizationId);
        return {
          total: Number(total.toFixed(2)),
          currentPeriod: Number(total.toFixed(2)),
          previousPeriod: 0,
          growthPercentage: 0,
          growthTrend: GrowthTrend.STABLE,
        };
      }
      const [total, current, previous] = await Promise.all([
        this.getTotalRevenue(organizationId),
        this.getPeriodRevenue(organizationId, ranges.currentStart, ranges.currentEnd),
        this.getPeriodRevenue(organizationId, ranges.previousStart, ranges.previousEnd),
      ]);
      const { percentage, trend } = calculateGrowth(current, previous);
      return {
        total: Number(total.toFixed(2)),
        currentPeriod: Number(current.toFixed(2)),
        previousPeriod: Number(previous.toFixed(2)),
        growthPercentage: percentage,
        growthTrend: trend,
      };
    };

    const buildSales = async (): Promise<SalesStats> => {
      if (period === DashboardPeriod.ALL_TIME) {
        const total = await this.getTotalSales(organizationId);
        return {
          total,
          currentPeriod: total,
          previousPeriod: 0,
          growthPercentage: 0,
          growthTrend: GrowthTrend.STABLE,
        };
      }
      const [total, current, previous] = await Promise.all([
        this.getTotalSales(organizationId),
        this.getPeriodSales(organizationId, ranges.currentStart, ranges.currentEnd),
        this.getPeriodSales(organizationId, ranges.previousStart, ranges.previousEnd),
      ]);
      const { percentage, trend } = calculateGrowth(current, previous);
      return {
        total,
        currentPeriod: current,
        previousPeriod: previous,
        growthPercentage: percentage,
        growthTrend: trend,
      };
    };

    const buildClients = async (): Promise<ClientStats> => {
      if (period === DashboardPeriod.ALL_TIME) {
        const total = await this.getTotalClients(organizationId);
        return {
          total,
          currentPeriod: total,
          previousPeriod: 0,
          growthPercentage: 0,
          growthTrend: GrowthTrend.STABLE,
        };
      }
      const [total, current, previous] = await Promise.all([
        this.getTotalClients(organizationId),
        this.getPeriodClients(organizationId, ranges.currentStart, ranges.currentEnd),
        this.getPeriodClients(organizationId, ranges.previousStart, ranges.previousEnd),
      ]);
      const { percentage, trend } = calculateGrowth(current, previous);
      return {
        total,
        currentPeriod: current,
        previousPeriod: previous,
        growthPercentage: percentage,
        growthTrend: trend,
      };
    };

    const products = await this.getProductsStats(organizationId);

    const [revenue, sales, clients] = await Promise.all([
      buildRevenue(),
      buildSales(),
      buildClients(),
    ]);

    return {
      revenue,
      sales,
      clients,
      products,
    };
  }

  async getSalesHistory(
    organizationId: string,
    userOrganizationId: string,
    startDate: Date,
    endDate: Date,
    groupBy: HistoryGroupBy,
  ): Promise<SalesHistoryData[]> {
    await this.assertOrganizationAccess(organizationId, userOrganizationId);

    const start = startDate instanceof Date ? startDate : new Date(startDate);
    const end = endDate instanceof Date ? endDate : new Date(endDate);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      throw new BadRequestException('INVALID_DATE_FORMAT');
    }

    if (start > end) {
      throw new BadRequestException('INVALID_DATE_RANGE');
    }
    const days = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
    if (days > MAX_DATE_RANGE_DAYS) {
      throw new BadRequestException('DATE_RANGE_TOO_LARGE');
    }

    return this.getSalesHistoryAggregated(organizationId, start, end, groupBy);
  }
}

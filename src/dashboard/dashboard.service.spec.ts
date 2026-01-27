import { Test, TestingModule } from '@nestjs/testing';
import {
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { PrismaService } from '../prisma/prisma.service';
import { DashboardPeriod } from './enums/dashboard-period.enum';
import { HistoryGroupBy } from './enums/history-group-by.enum';

const mockPrisma = {
  organization: { findUnique: jest.fn() },
  sale: { aggregate: jest.fn(), count: jest.fn() },
  client: { count: jest.fn() },
  product: { count: jest.fn() },
  $queryRaw: jest.fn(),
};

describe('DashboardService', () => {
  let service: DashboardService;
  const orgId = 'org-1';
  const userOrgId = 'org-1';

  beforeEach(async () => {
    jest.clearAllMocks();
    mockPrisma.organization.findUnique.mockResolvedValue({ id: orgId });
    mockPrisma.sale.aggregate.mockResolvedValue({ _sum: { total: 1000 } });
    mockPrisma.sale.count.mockResolvedValue(10);
    mockPrisma.client.count.mockResolvedValue(5);
    mockPrisma.product.count.mockResolvedValue(3);
    mockPrisma.$queryRaw.mockResolvedValue([
      {
        period_start: new Date('2025-01-01'),
        revenue: '500',
        sales_count: '2',
        clients_count: '1',
      },
    ]);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
  });

  describe('getDashboardStats', () => {
    it('throws ForbiddenException when user org does not match', async () => {
      await expect(
        service.getDashboardStats(orgId, 'other-org', DashboardPeriod.MONTH),
      ).rejects.toThrow(ForbiddenException);
      expect(mockPrisma.organization.findUnique).not.toHaveBeenCalled();
    });

    it('throws ORGANIZATION_NOT_FOUND when org does not exist', async () => {
      mockPrisma.organization.findUnique.mockResolvedValue(null);

      await expect(
        service.getDashboardStats(orgId, userOrgId, DashboardPeriod.MONTH),
      ).rejects.toThrow(NotFoundException);
    });

    it('returns stats structure for MONTH period', async () => {
      const result = await service.getDashboardStats(
        orgId,
        userOrgId,
        DashboardPeriod.MONTH,
      );

      expect(result).toMatchObject({
        revenue: expect.objectContaining({
          total: expect.any(Number),
          currentPeriod: expect.any(Number),
          previousPeriod: expect.any(Number),
          growthPercentage: expect.any(Number),
          growthTrend: expect.any(String),
        }),
        sales: expect.objectContaining({
          total: expect.any(Number),
          currentPeriod: expect.any(Number),
          previousPeriod: expect.any(Number),
        }),
        clients: expect.objectContaining({
          total: expect.any(Number),
          currentPeriod: expect.any(Number),
          previousPeriod: expect.any(Number),
        }),
        products: expect.objectContaining({
          total: expect.any(Number),
          active: expect.any(Number),
          inactive: expect.any(Number),
        }),
      });
    });

    it('ALL_TIME returns stable growth', async () => {
      const result = await service.getDashboardStats(
        orgId,
        userOrgId,
        DashboardPeriod.ALL_TIME,
      );

      expect(result.revenue.growthTrend).toBe('STABLE');
      expect(result.revenue.growthPercentage).toBe(0);
    });
  });

  describe('getSalesHistory', () => {
    const start = new Date('2025-01-01');
    const end = new Date('2025-01-31');

    it('throws INVALID_DATE_RANGE when start > end', async () => {
      await expect(
        service.getSalesHistory(
          orgId,
          userOrgId,
          new Date('2025-01-31'),
          new Date('2025-01-01'),
          HistoryGroupBy.DAY,
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('throws DATE_RANGE_TOO_LARGE when range > 365 days', async () => {
      const start = new Date('2024-01-01');
      const end = new Date('2025-06-01');

      await expect(
        service.getSalesHistory(orgId, userOrgId, start, end, HistoryGroupBy.DAY),
      ).rejects.toThrow(BadRequestException);
    });

    it('returns history array for valid range and groupBy DAY', async () => {
      const result = await service.getSalesHistory(
        orgId,
        userOrgId,
        start,
        end,
        HistoryGroupBy.DAY,
      );

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThanOrEqual(0);
      if (result.length) {
        expect(result[0]).toMatchObject({
          date: expect.any(Date),
          revenue: expect.any(Number),
          salesCount: expect.any(Number),
          clientsCount: expect.any(Number),
        });
      }
    });
  });
});

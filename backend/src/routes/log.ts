// src/routes/log.ts

import { Router } from "express";
import { prisma } from "../lib/prisma";
import { locationKey } from "../lib/boxDto";
import { validateQuery } from "../lib/validators/validate";
import { logListQuery } from "../lib/validators/logSchemas";

const router = Router();

// ===== GET /api/v1/log =====
router.get("/", validateQuery(logListQuery), async (req, res) => {
  try {
    const {
      action,
      blood,
      dateFrom,
      dateTo,
    } = req.query as Record<string, string | undefined>;

    const pageNum = Number(req.query.page) || 1;
    const size = Number(req.query.pageSize) || 20;

    const where: Record<string, unknown> = {};
    if (action) where.action = (action as string).toUpperCase();
    if (blood) {
      where.box = { blood: (blood as string).toUpperCase() };
    }

    // กรองช่วงวันที่ (เวลาไทย)
    const ts: Record<string, Date> = {};
    if (dateFrom) ts.gte = new Date(`${dateFrom}T00:00:00+07:00`);
    if (dateTo) ts.lte = new Date(`${dateTo}T23:59:59.999+07:00`);
    if (Object.keys(ts).length) where.timestamp = ts;

    const [entries, total] = await Promise.all([
      prisma.logEntry.findMany({
        where,
        include: {
          box: {
            select: {
              boxLabel: true,
              type: true,
              blood: true,
              shelf: true,
              zone: { select: { legacyKey: true, name: true } },
            },
          },
          user: { select: { name: true } },
        },
        orderBy: { timestamp: "desc" },
        take: size,
        skip: (pageNum - 1) * size,
      }),
      prisma.logEntry.count({ where }),
    ]);

    const result = entries.map((e) => ({
      id: e.id,
      action: e.action.toLowerCase(),
      boxLabel: e.box?.boxLabel || "-",
      type: e.box?.type || "FFP",
      blood: e.box?.blood || "-",
      units: [],
      unitCount: e.unitCount,
      location: e.box ? locationKey(e.box.zone) : undefined,
      zoneName: e.box?.zone?.name,
      shelf: e.box?.shelf,
      timestamp: e.timestamp.toISOString(),
      detail: e.detail,
      performedBy: e.user?.name,
    }));

    res.json({
      data: result,
      total,
      page: pageNum,
      pageSize: size,
      totalPages: Math.ceil(total / size),
    });
  } catch (error) {
    console.error("GET /log error:", error);
    res.status(500).json({ message: "เกิดข้อผิดพลาด" });
  }
});

export default router;

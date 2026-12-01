// src/routes/settings.ts

import { Router } from "express";
import { prisma } from "../lib/prisma";
import { adminOnly } from "../middleware/auth";

const router = Router();

// ===== GET /api/v1/settings =====
router.get("/", async (_req, res) => {
  try {
    const settings = await prisma.setting.findMany();

    const result: Record<string, unknown> = {};
    for (const s of settings) {
      result[s.key] = s.value;
    }

    res.json(result);
  } catch (error) {
    console.error("GET /settings error:", error);
    res.status(500).json({ message: "เกิดข้อผิดพลาด" });
  }
});

// ===== PUT /api/v1/settings =====
router.put("/", adminOnly, async (req, res) => {
  try {
    // ค่าขั้นต่ำสต็อกย้ายไป PUT /api/v1/stock/min-stock (ราย ชนิด × หมู่) แล้ว
    // settings.key = 'minimumStock' เดิมยังเก็บไว้ในตาราง แต่ไม่ถูกอ่าน/เขียนอีก
    const { shelfPositions } = req.body;

    if (shelfPositions !== undefined) {
      if (typeof shelfPositions !== "object" || shelfPositions === null || Array.isArray(shelfPositions)) {
        res.status(400).json({ message: "shelfPositions ต้องเป็น object" });
        return;
      }
      const val = JSON.stringify(shelfPositions);
      if (val.length > 10_000) {
        res.status(400).json({ message: "shelfPositions มีขนาดใหญ่เกินไป" });
        return;
      }
      await prisma.setting.upsert({
        where: { key: "shelfPositions" },
        update: { value: val },
        create: { key: "shelfPositions", value: val },
      });
    }

    res.json({ message: "บันทึกการตั้งค่าสำเร็จ" });
  } catch (error) {
    console.error("PUT /settings error:", error);
    res.status(500).json({ message: "เกิดข้อผิดพลาด" });
  }
});

export default router;

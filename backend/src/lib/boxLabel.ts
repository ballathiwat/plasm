// backend/src/lib/boxLabel.ts
// เลขกล่อง {ชนิด}_{หมู่}_{ปี}_{เลขรัน 5 หลัก} — ใช้ร่วมกันตอนสร้างกล่องและตอนแก้หมู่เลือด

import type { Prisma } from "@prisma/client";

export const formatLabel = (type: string, blood: string, year: number, no: number) =>
  `${type}_${blood}_${year}_${String(no).padStart(5, "0")}`;

const labelNo = (label?: string) =>
  label ? parseInt(label.replace(/.*[_-]/, ""), 10) || 0 : 0;

/**
 * เลขรันถัดไปของคู่ ชนิด × หมู่ × ปี — ต่อจากเลขสูงสุดของกล่องที่มีอยู่จริง (รวม WITHDRAWN)
 * และนับเลขที่เลิกใช้เพราะแก้หมู่เลือดด้วย เพื่อไม่ให้เลขบนฉลากเก่าถูกออกซ้ำให้กล่องอื่น
 */
export async function nextBoxNo(
  db: Prisma.TransactionClient,
  type: string,
  blood: string,
  year: number,
): Promise<number> {
  const [box, retired] = await Promise.all([
    db.box.findFirst({
      where: { type, blood, year },
      orderBy: { boxLabel: "desc" },
      select: { boxLabel: true },
    }),
    db.boxBloodCorrection.findFirst({
      where: { fromBlood: blood, box: { type, year } },
      orderBy: { oldLabel: "desc" },
      select: { oldLabel: true },
    }),
  ]);
  return Math.max(labelNo(box?.boxLabel), labelNo(retired?.oldLabel)) + 1;
}

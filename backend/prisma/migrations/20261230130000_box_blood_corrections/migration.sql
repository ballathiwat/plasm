-- CreateTable: ประวัติการแก้หมู่เลือดของกล่อง (เก็บเลขกล่องเดิมไว้กันออกเลขซ้ำ)
CREATE TABLE "box_blood_corrections" (
    "id" TEXT NOT NULL,
    "box_id" TEXT NOT NULL,
    "from_blood" TEXT NOT NULL,
    "to_blood" TEXT NOT NULL,
    "old_label" TEXT NOT NULL,
    "new_label" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "user_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "box_blood_corrections_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "box_blood_corrections_old_label_key" ON "box_blood_corrections"("old_label");
CREATE INDEX "box_blood_corrections_box_id_idx" ON "box_blood_corrections"("box_id");

-- AddForeignKey
ALTER TABLE "box_blood_corrections" ADD CONSTRAINT "box_blood_corrections_box_id_fkey"
  FOREIGN KEY ("box_id") REFERENCES "boxes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "box_blood_corrections" ADD CONSTRAINT "box_blood_corrections_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

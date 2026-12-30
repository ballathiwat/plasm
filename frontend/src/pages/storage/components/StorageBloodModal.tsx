// ============================================================
//  frontend/src/pages/storage/components/StorageBloodModal.tsx
//  แก้หมู่เลือดของกล่องที่บันทึกผิด (ADMIN) — ใช้ได้ทั้งกล่องที่เก็บอยู่และนำออกแล้ว
// ============================================================

import { useMemo, useState } from 'react'
import { ArrowRight, Droplet, Info } from 'lucide-react'
import Modal from '../../../components/common/Modal'
import Button from '../../../components/common/Button'
import FormInput from '../../../components/common/FormInput'
import SelectDropdown, { type OptionType } from '../../../components/common/SelectDropdown'
import type { MasterCode, StorageListItem } from '../services/StorageType'

const REASON_MAX = 300

interface Props {
  box: StorageListItem
  bloodTypes: MasterCode[]
  /** คืน null เมื่อสำเร็จ (ผู้เรียกปิด modal เอง) / ข้อความ error */
  onSave: (box: StorageListItem, blood: string, reason: string) => Promise<string | null>
  onClose: () => void
}

export default function StorageBloodModal({ box, bloodTypes, onSave, onClose }: Props) {
  const [blood, setBlood] = useState('')
  const [reason, setReason] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const options = useMemo<OptionType[]>(
    () => bloodTypes
      .filter((b) => b.active && b.code !== box.blood)
      .map((b) => ({ value: b.code, label: b.code })),
    [bloodTypes, box.blood],
  )
  const withdrawn = box.unitCount - box.storedCount
  const complete = blood !== '' && reason.trim() !== ''

  const handleSave = async () => {
    if (!complete || saving) return
    setSaving(true)
    setError('')
    const err = await onSave(box, blood, reason.trim())
    setSaving(false)
    if (err) setError(err)
  }

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      title={<span className="sto-modal-title sto-modal-title--stack"><span>แก้หมู่เลือด</span><span className="sto-mono sto-modal-title__sub">{box.boxLabel}</span></span>}
      titleIcon={<Droplet size={18} />}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>ยกเลิก</Button>
          <Button variant="primary" onClick={handleSave} disabled={!complete} loading={saving}>
            {blood ? `แก้เป็นหมู่ ${blood}` : 'แก้หมู่เลือด'}
          </Button>
        </>
      }
    >
      <div className="sto-move__compare">
        <div className="sto-move__side">
          <div className="sto-move__caption">หมู่เดิม</div>
          <div className="sto-move__value">{box.type} · {box.blood}</div>
        </div>
        <ArrowRight size={18} className="sto-move__arrow" aria-hidden="true" />
        <div className="sto-move__side">
          <div className="sto-move__caption">หมู่ที่ถูกต้อง</div>
          <div className={`sto-move__value ${blood ? 'sto-move__value--new' : 'sto-move__value--idle'}`}>
            {blood ? `${box.type} · ${blood}` : 'ยังไม่เลือก'}
          </div>
        </div>
      </div>

      <div className="sto-blood__fields">
        <SelectDropdown
          label="หมู่เลือดที่ถูกต้อง (ตามฉลากบนถุง)"
          placeholder="เลือกหมู่เลือด..."
          options={options}
          value={options.find((o) => o.value === blood) ?? null}
          onChange={(o: OptionType | null) => { setBlood(o?.value ?? ''); setError('') }}
          disabled={saving}
        />
        <FormInput
          label="เหตุผล"
          type="textarea"
          required
          rows={2}
          maxLength={REASON_MAX}
          placeholder="เช่น เลือกหมู่เลือดผิดตอนจัดเก็บ"
          value={reason}
          onChange={setReason}
          disabled={saving}
        />
      </div>

      <p className="sto-info">
        <Info size={16} aria-hidden="true" />
        <span>
          แก้ทั้งกล่อง {box.unitCount} ถุง และออกเลขกล่องใหม่ ยอดในประวัติและรายงานย้อนหลังจะเปลี่ยนตามหมู่ใหม่
          {box.storedCount > 0 && ' — ต้องติดฉลากใหม่แทนใบเดิม'}
        </span>
      </p>
      {withdrawn > 0 && (
        <p className="sto-warn" role="note">
          นำออกไปแล้ว {withdrawn} ถุงในชื่อหมู่ {box.blood} — ต้องแจ้งหน่วยงานที่รับถุงไปด้วย
        </p>
      )}

      {error && <p className="sto-error" role="alert">{error}</p>}
    </Modal>
  )
}

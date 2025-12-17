# Database Structure - ระบบ KPI โรงพยาบาล

## ภาพรวมระบบ

ระบบจัดการตัวชี้วัด KPI สำหรับโรงพยาบาล รองรับการบันทึก ติดตาม และรายงานผลตัวชี้วัดประสิทธิภาพของหน่วยงานต่างๆ

---

## Entity Relationship Diagram

```
┌─────────────┐       ┌──────────────┐       ┌─────────────┐
│  Hospital   │──────<│  Department  │>──────│    User     │
└─────────────┘       └──────────────┘       └─────────────┘
                             │                      │
                             │                      │
                             ▼                      ▼
┌─────────────┐       ┌──────────────┐       ┌─────────────┐
│ KpiCategory │──────<│     Kpi      │>──────│    Role     │
└─────────────┘       └──────────────┘       └─────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
       ┌───────────┐  ┌───────────┐  ┌───────────┐
       │ KpiTarget │  │ KpiResult │  │ AuditLog  │
       └───────────┘  └───────────┘  └───────────┘
```

---

## ตารางข้อมูล

### 1. Hospital (โรงพยาบาล)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| code | String | รหัสโรงพยาบาล (Unique) |
| name | String | ชื่อโรงพยาบาล |
| nameEn | String? | ชื่อภาษาอังกฤษ |
| address | String? | ที่อยู่ |
| phone | String? | เบอร์โทรศัพท์ |
| email | String? | อีเมล |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

---

### 2. Department (แผนก/หน่วยงาน)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| code | String | รหัสแผนก |
| name | String | ชื่อแผนก |
| nameEn | String? | ชื่อภาษาอังกฤษ |
| description | String? | คำอธิบาย |
| hospitalId | Int | FK → Hospital |
| parentId | Int? | FK → Department (สำหรับ hierarchy) |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

**Unique Constraint:** `hospitalId + code`

---

### 3. KpiCategory (หมวดหมู่ KPI)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| code | String | รหัสหมวดหมู่ (Unique) |
| name | String | ชื่อหมวดหมู่ |
| nameEn | String? | ชื่อภาษาอังกฤษ |
| description | String? | คำอธิบาย |
| sortOrder | Int | ลำดับการแสดงผล |
| isActive | Boolean | สถานะใช้งาน |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

**ตัวอย่างหมวดหมู่:**
- ด้านคุณภาพการรักษา
- ด้านความปลอดภัยผู้ป่วย
- ด้านการเงิน
- ด้านทรัพยากรบุคคล
- ด้านความพึงพอใจ

---

### 4. Kpi (ตัวชี้วัด)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| code | String | รหัส KPI (Unique) |
| name | String | ชื่อ KPI |
| nameEn | String? | ชื่อภาษาอังกฤษ |
| description | String? | คำอธิบาย/นิยาม |
| formula | String? | สูตรคำนวณ |
| unit | String? | หน่วยวัด (%, คน, ครั้ง, วัน) |
| dataType | String | ประเภทข้อมูล |
| frequency | String | ความถี่ในการวัด |
| targetDirection | String | ทิศทางเป้าหมาย |
| minValue | Float? | ค่าต่ำสุดที่เป็นไปได้ |
| maxValue | Float? | ค่าสูงสุดที่เป็นไปได้ |
| categoryId | Int | FK → KpiCategory |
| departmentId | Int? | FK → Department (null = ทุกแผนก) |
| isActive | Boolean | สถานะใช้งาน |
| sortOrder | Int | ลำดับการแสดงผล |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

**ค่าที่เป็นไปได้:**

| Field | Values |
|-------|--------|
| dataType | `NUMBER`, `PERCENTAGE`, `TEXT` |
| frequency | `DAILY`, `WEEKLY`, `MONTHLY`, `QUARTERLY`, `YEARLY` |
| targetDirection | `HIGHER_IS_BETTER`, `LOWER_IS_BETTER`, `TARGET_VALUE` |

---

### 5. KpiTarget (เป้าหมาย KPI)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| kpiId | Int | FK → Kpi |
| fiscalYear | Int | ปีงบประมาณ |
| targetValue | Float | ค่าเป้าหมาย |
| minValue | Float? | ค่าต่ำสุดที่ยอมรับ |
| maxValue | Float? | ค่าสูงสุดที่ยอมรับ |
| greenValue | Float? | ค่าสีเขียว (ดีมาก) |
| yellowValue | Float? | ค่าสีเหลือง (พอใช้) |
| redValue | Float? | ค่าสีแดง (ต้องปรับปรุง) |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

**Unique Constraint:** `kpiId + fiscalYear`

---

### 6. KpiResult (ผลลัพธ์ KPI)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| kpiId | Int | FK → Kpi |
| departmentId | Int | FK → Department |
| fiscalYear | Int | ปีงบประมาณ |
| month | Int? | เดือน (1-12) |
| quarter | Int? | ไตรมาส (1-4) |
| numerator | Float? | ตัวเศษ |
| denominator | Float? | ตัวส่วน |
| actualValue | Float | ค่าจริงที่วัดได้ |
| status | String | สถานะ |
| remarks | String? | หมายเหตุ |
| submittedAt | DateTime? | วันที่ส่ง |
| submittedById | Int? | FK → User (ผู้ส่ง) |
| approvedAt | DateTime? | วันที่อนุมัติ |
| approvedById | Int? | FK → User (ผู้อนุมัติ) |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

**ค่า status:**
| Status | Description |
|--------|-------------|
| `DRAFT` | ร่าง |
| `SUBMITTED` | ส่งแล้ว |
| `APPROVED` | อนุมัติแล้ว |
| `REJECTED` | ถูกปฏิเสธ |

**Unique Constraint:** `kpiId + departmentId + fiscalYear + month`

---

### 7. Role (บทบาท)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| code | String | รหัสบทบาท (Unique) |
| name | String | ชื่อบทบาท |
| description | String? | คำอธิบาย |
| permissions | String? | สิทธิ์การใช้งาน (JSON) |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

**บทบาทมาตรฐาน:**
| Code | Name | Description |
|------|------|-------------|
| `ADMIN` | ผู้ดูแลระบบ | จัดการทุกอย่างในระบบ |
| `MANAGER` | ผู้จัดการ | อนุมัติและดูรายงาน |
| `USER` | ผู้ใช้งาน | บันทึกข้อมูล KPI |
| `VIEWER` | ผู้ดูรายงาน | ดูรายงานอย่างเดียว |

---

### 8. User (ผู้ใช้งาน)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| employeeId | String | รหัสพนักงาน (Unique) |
| email | String | อีเมล (Unique) |
| password | String | รหัสผ่าน (hashed) |
| firstName | String | ชื่อ |
| lastName | String | นามสกุล |
| phone | String? | เบอร์โทร |
| position | String? | ตำแหน่ง |
| hospitalId | Int? | FK → Hospital |
| departmentId | Int? | FK → Department |
| roleId | Int | FK → Role |
| isActive | Boolean | สถานะใช้งาน |
| lastLoginAt | DateTime? | วันที่เข้าสู่ระบบล่าสุด |
| createdAt | DateTime | วันที่สร้าง |
| updatedAt | DateTime | วันที่แก้ไขล่าสุด |

---

### 9. AuditLog (บันทึกการเปลี่ยนแปลง)

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary Key |
| tableName | String | ชื่อตารางที่มีการเปลี่ยนแปลง |
| recordId | Int | ID ของ record |
| action | String | การกระทำ (`CREATE`, `UPDATE`, `DELETE`) |
| oldValues | String? | ค่าเดิม (JSON) |
| newValues | String? | ค่าใหม่ (JSON) |
| userId | Int? | ผู้ดำเนินการ |
| ipAddress | String? | IP Address |
| userAgent | String? | User Agent |
| createdAt | DateTime | วันที่บันทึก |

---

## ตัวอย่าง KPI สำหรับโรงพยาบาล

### ด้านคุณภาพการรักษา
| Code | Name | Unit | Target |
|------|------|------|--------|
| QUA001 | อัตราการกลับมารักษาซ้ำภายใน 28 วัน | % | < 5% |
| QUA002 | ระยะเวลารอคอยเฉลี่ย OPD | นาที | < 60 |
| QUA003 | อัตราการติดเชื้อในโรงพยาบาล | % | < 2% |

### ด้านความปลอดภัยผู้ป่วย
| Code | Name | Unit | Target |
|------|------|------|--------|
| SAF001 | อัตราการพลัดตกหกล้ม | ครั้ง/1000 วันนอน | < 1 |
| SAF002 | อัตราการเกิด Medication Error | % | < 0.5% |
| SAF003 | อัตราการเกิด Pressure Ulcer | % | < 1% |

### ด้านการเงิน
| Code | Name | Unit | Target |
|------|------|------|--------|
| FIN001 | อัตราการเก็บเงินได้ | % | > 95% |
| FIN002 | ต้นทุนต่อหน่วยบริการ | บาท | ตามเป้า |
| FIN003 | รายได้เฉลี่ยต่อเตียง | บาท | > 500,000 |

### ด้านความพึงพอใจ
| Code | Name | Unit | Target |
|------|------|------|--------|
| SAT001 | ความพึงพอใจผู้รับบริการ | % | > 85% |
| SAT002 | อัตราการร้องเรียน | ครั้ง/เดือน | < 5 |
| SAT003 | Net Promoter Score (NPS) | คะแนน | > 50 |

---

## Workflow การบันทึก KPI

```
┌─────────┐     ┌───────────┐     ┌──────────┐     ┌──────────┐
│  DRAFT  │────>│ SUBMITTED │────>│ APPROVED │     │ REJECTED │
└─────────┘     └───────────┘     └──────────┘     └──────────┘
     │                │                                  │
     │                └──────────────────────────────────┘
     │                              │
     └──────────────────────────────┘
                 (แก้ไขและส่งใหม่)
```

1. **DRAFT** - ผู้ใช้สร้างและบันทึกข้อมูล
2. **SUBMITTED** - ผู้ใช้ส่งข้อมูลเพื่อรออนุมัติ
3. **APPROVED** - ผู้จัดการอนุมัติข้อมูล
4. **REJECTED** - ผู้จัดการปฏิเสธ → กลับไปแก้ไข

---

## การคำนวณสถานะ (RAG Status)

| สี | สถานะ | เงื่อนไข (Higher is Better) | เงื่อนไข (Lower is Better) |
|-----|-------|---------------------------|---------------------------|
| 🟢 Green | ดีมาก | actualValue >= greenValue | actualValue <= greenValue |
| 🟡 Yellow | พอใช้ | actualValue >= yellowValue | actualValue <= yellowValue |
| 🔴 Red | ต้องปรับปรุง | actualValue < yellowValue | actualValue > yellowValue |

---

## Notes

- ใช้ SQLite เป็นฐานข้อมูล
- รองรับ Multi-hospital
- รองรับ Department hierarchy
- มี Audit trail สำหรับการติดตามการเปลี่ยนแปลง
- รองรับการกำหนดเป้าหมายรายปี

"use client";

export default function AboutPage() {
  const hospitalInfo = {
    name: "โรงพยาบาลทดสอบ",
    englishName: "Test Hospital",
    established: "พ.ศ. 2540",
    type: "โรงพยาบาลรัฐบาล ระดับตติยภูมิ",
    beds: 500,
    address: "123 ถนนสุขภาพดี ตำบลรักษาใจ อำเภอเมือง จังหวัดกรุงเทพมหานคร 10100",
    phone: "02-123-4567",
    fax: "02-123-4568",
    email: "info@testhospital.go.th",
    website: "www.testhospital.go.th",
    vision: "เป็นโรงพยาบาลชั้นนำที่ให้บริการทางการแพทย์ที่มีคุณภาพระดับสากล เพื่อสุขภาพที่ดีของประชาชน",
    mission: [
      "ให้บริการทางการแพทย์ที่มีคุณภาพ ปลอดภัย และได้มาตรฐาน",
      "พัฒนาบุคลากรให้มีความรู้ความสามารถและคุณธรรม",
      "สร้างเครือข่ายความร่วมมือกับหน่วยงานทั้งภาครัฐและเอกชน",
      "พัฒนาระบบบริหารจัดการที่มีประสิทธิภาพและโปร่งใส",
    ],
    values: ["คุณภาพ", "ความปลอดภัย", "ความเป็นเลิศ", "จริยธรรม", "ทีมงาน"],
  };

  const departments = [
    { name: "แผนกอายุรกรรม", doctors: 25, nurses: 50 },
    { name: "แผนกศัลยกรรม", doctors: 20, nurses: 40 },
    { name: "แผนกกุมารเวชกรรม", doctors: 15, nurses: 35 },
    { name: "แผนกสูติ-นรีเวชกรรม", doctors: 12, nurses: 30 },
    { name: "แผนกฉุกเฉิน", doctors: 18, nurses: 45 },
    { name: "แผนกผู้ป่วยนอก", doctors: 30, nurses: 60 },
  ];

  const statistics = [
    { label: "ผู้ป่วยนอก/ปี", value: "450,000", icon: "🏥" },
    { label: "ผู้ป่วยใน/ปี", value: "35,000", icon: "🛏️" },
    { label: "การผ่าตัด/ปี", value: "12,000", icon: "⚕️" },
    { label: "บุคลากรทั้งหมด", value: "1,500", icon: "👨‍⚕️" },
  ];

  const certifications = [
    { name: "HA (Hospital Accreditation)", year: "2565" },
    { name: "JCI (Joint Commission International)", year: "2566" },
    { name: "ISO 9001:2015", year: "2564" },
    { name: "ISO 15189 (ห้องปฏิบัติการ)", year: "2565" },
  ];

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-base-content mb-2">
            🏥 {hospitalInfo.name}
          </h1>
          <p className="text-xl text-base-content/70">{hospitalInfo.englishName}</p>
          <div className="badge badge-primary badge-lg mt-2 font-medium" style={{ color: 'white' }}>{hospitalInfo.type}</div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statistics.map((stat, index) => (
            <div key={index} className="stat bg-base-100 rounded-box shadow">
              <div className="stat-figure text-3xl">{stat.icon}</div>
              <div className="stat-title text-base-content/70">{stat.label}</div>
              <div className="stat-value text-primary">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vision & Mission */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-base-content">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                วิสัยทัศน์
              </h2>
              <p className="text-base-content/80">{hospitalInfo.vision}</p>

              <div className="divider"></div>

              <h2 className="card-title text-base-content">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                พันธกิจ
              </h2>
              <ul className="list-disc list-inside space-y-1">
                {hospitalInfo.mission.map((item, index) => (
                  <li key={index} className="text-base-content/80">{item}</li>
                ))}
              </ul>

              <div className="divider"></div>

              <h2 className="card-title text-base-content">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                ค่านิยมองค์กร
              </h2>
              <div className="flex flex-wrap gap-2">
                {hospitalInfo.values.map((value, index) => (
                  <span key={index} className="badge badge-outline badge-lg">{value}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-base-content">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                ข้อมูลติดต่อ
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="font-medium text-base-content">ที่อยู่</p>
                    <p className="text-base-content/70">{hospitalInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📞</span>
                  <div>
                    <p className="font-medium text-base-content">โทรศัพท์</p>
                    <p className="text-base-content/70">{hospitalInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📠</span>
                  <div>
                    <p className="font-medium text-base-content">แฟกซ์</p>
                    <p className="text-base-content/70">{hospitalInfo.fax}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📧</span>
                  <div>
                    <p className="font-medium text-base-content">อีเมล</p>
                    <p className="text-base-content/70">{hospitalInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">🌐</span>
                  <div>
                    <p className="font-medium text-base-content">เว็บไซต์</p>
                    <p className="text-base-content/70">{hospitalInfo.website}</p>
                  </div>
                </div>
              </div>

              <div className="divider"></div>

              <div className="flex items-center gap-3">
                <span className="text-xl">🏛️</span>
                <div>
                  <p className="font-medium text-base-content">ก่อตั้งเมื่อ</p>
                  <p className="text-base-content/70">{hospitalInfo.established}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl">🛏️</span>
                <div>
                  <p className="font-medium text-base-content">จำนวนเตียง</p>
                  <p className="text-base-content/70">{hospitalInfo.beds} เตียง</p>
                </div>
              </div>
            </div>
          </div>

          {/* Departments */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-base-content">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                แผนกต่างๆ
              </h2>
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th className="text-base-content">แผนก</th>
                      <th className="text-base-content text-center">แพทย์</th>
                      <th className="text-base-content text-center">พยาบาล</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departments.map((dept, index) => (
                      <tr key={index}>
                        <td className="text-base-content">{dept.name}</td>
                        <td className="text-center text-base-content">{dept.doctors}</td>
                        <td className="text-center text-base-content">{dept.nurses}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th className="text-base-content">รวม</th>
                      <th className="text-center text-base-content">
                        {departments.reduce((sum, d) => sum + d.doctors, 0)}
                      </th>
                      <th className="text-center text-base-content">
                        {departments.reduce((sum, d) => sum + d.nurses, 0)}
                      </th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-base-content">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                การรับรองคุณภาพ
              </h2>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-base-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🏆</span>
                      <span className="font-medium text-base-content">{cert.name}</span>
                    </div>
                    <span className="badge badge-success text-success-content">ปี {cert.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 p-4">
          <p className="text-base-content/60">
            © {new Date().getFullYear()} {hospitalInfo.name} - สงวนลิขสิทธิ์
          </p>
        </div>
      </div>
    </div>
  );
}

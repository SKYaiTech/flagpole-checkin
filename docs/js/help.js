// คู่มือการใช้งานในระบบ (ไทย/English) — แก้เนื้อหาได้ที่ MANUAL ด้านล่าง
(() => {
  const { esc } = App;
  const T = (th, en) => ({ th, en });

  const MANUAL = {
    teacher: [
      { h: T("1. เข้าใช้งานครั้งแรก", "1. First-time sign in"), i: [
        T("เปิดระบบจากเมนูใน LINE (ใช้ LINE เครื่องที่จะใช้เช็กชื่อประจำ)", "Open the system from the LINE menu (use the LINE account on the phone you will normally use)."),
        T("กรอกเลขบัตรประชาชน 13 หลัก (ชาวต่างชาติและนักศึกษาใช้รหัสผู้ใช้ที่ผู้ดูแลแจ้ง) และรหัสผ่านเริ่มต้นที่ได้รับ", "Enter your 13-digit national ID (foreign staff and students use the user code given by the administrator) and the initial password you received."),
        T("ระบบจะให้ตั้งรหัสผ่านใหม่ของตนเอง (อย่างน้อย 8 ตัวอักษร) และยอมรับเงื่อนไขข้อมูลส่วนบุคคล", "You will be asked to set your own new password (at least 8 characters) and accept the privacy notice."),
        T("เมื่อเข้าสำเร็จ บัญชี LINE ของคุณจะถูกผูกกับบัญชีครูโดยอัตโนมัติ ครั้งต่อไประบบจะจำให้", "After signing in, your LINE account is linked to your teacher account automatically; next time the system remembers you."),
      ] },
      { h: T("2. เช็กชื่อหน้าเสาธง", "2. Checking in at the flagpole"), i: [
        T("ไปที่แท็บ \"เช็กชื่อ\" เปิด GPS (ตำแหน่ง) ในโทรศัพท์และอนุญาตให้ LINE ใช้ตำแหน่ง", "Go to the \"Check-in\" tab, turn on location (GPS) on your phone and allow LINE to use it."),
        T("ต้องอยู่ในรัศมีของเสาธง และสัญญาณ GPS แม่นยำพอ รอจนระบบแสดงว่าอยู่ในพื้นที่ แล้วกดปุ่มเช็กชื่อ", "You must be within the flagpole radius with an accurate GPS signal. Wait until the system shows you are in the area, then press the check-in button."),
        T("เวลาปกติ: เปิดเช็ก 08:00 · เช็กก่อน 08:40 นับว่า \"มา\" · หลังจากนั้นถึง 12:00 นับว่า \"สาย\" · หลัง 12:00 ปิดรับ (ผู้ดูแลปรับเวลาได้)", "Normal times: opens 08:00 · before 08:40 counts as \"Present\" · after that until 12:00 counts as \"Late\" · closed after 12:00 (the administrator can change these)."),
        T("วันหยุดหรือวันที่ไม่ใช่วันทำการ ระบบจะไม่เปิดให้เช็กชื่อ", "Check-in is not available on holidays or non-working days."),
      ] },
      { h: T("3. แจ้งสถานะ (ลา / ราชการ / หมายเหตุ)", "3. Reporting a status (leave / official duty / note)"), i: [
        T("ถ้าไม่ได้มาเสาธง ให้เข้าแท็บ \"แจ้งสถานะ\" เลือก ลากิจ ลาป่วย ราชการ ลาคลอด หรือหมายเหตุ", "If you will not attend, open the \"Report\" tab and choose Personal leave, Sick leave, Official duty, Maternity leave or Note."),
        T("สถานะ \"หมายเหตุ\" ต้องพิมพ์ข้อความอธิบายด้วย", "The \"Note\" status requires a short explanation."),
      ] },
      { h: T("4. ลืมเช็กชื่อ / ขอแก้ไขย้อนหลัง", "4. Forgot to check in / request a correction"), i: [
        T("ไปที่แท็บ \"ประวัติ\" กดปุ่ม \"ขอแก้ไข\" ที่วันนั้น หรือใช้ฟอร์มในแท็บ \"แจ้งสถานะ\"", "Open the \"History\" tab and press \"Request correction\" on that day, or use the form in the \"Report\" tab."),
        T("เลือกสถานะที่ถูกต้อง ใส่เหตุผลอย่างน้อย 4 ตัวอักษร แล้วส่งคำขอ คำขอจะไปที่รองผู้อำนวยการเพื่อพิจารณา", "Choose the correct status, give a reason of at least 4 characters and submit. The request goes to the deputy director for approval."),
        T("ขอย้อนหลังได้ไม่เกิน 60 วัน, ค้างรอได้ไม่เกิน 5 คำขอ, วันละ 1 คำขอ ถ้ายังไม่ได้พิจารณาสามารถยกเลิกคำขอได้", "You can request up to 60 days back, with at most 5 pending requests and one per day. A pending request can be cancelled."),
        T("เมื่ออนุมัติแล้ว สถานะจะปรากฏในประวัติของคุณ", "Once approved, the status appears in your history."),
      ] },
      { h: T("5. ประวัติและข้อมูลของฉัน", "5. History and my profile"), i: [
        T("แท็บ \"ประวัติ\" แสดงผลเช็กชื่อรายเดือน เลือกเดือนที่ต้องการได้", "The \"History\" tab shows your monthly records; pick any month."),
        T("แท็บ \"ข้อมูลฉัน\" แสดงข้อมูลส่วนตัว เปลี่ยนรหัสผ่าน และออกจากระบบ", "The \"Me\" tab shows your details, lets you change your password and sign out."),
      ] },
      { h: T("6. ลืมรหัสผ่าน", "6. Forgot password"), i: [
        T("หน้าเข้าสู่ระบบกด \"ลืมรหัสผ่าน\" กรอกเลขบัตร/รหัสผู้ใช้ ระบบจะส่งลิงก์ตั้งรหัสใหม่ไปที่อีเมลที่ลงทะเบียนไว้", "On the sign-in page press \"Forgot password\", enter your ID/user code and a reset link will be emailed to your registered address."),
        T("ถ้าไม่ได้รับอีเมล ตรวจโฟลเดอร์สแปม หรือติดต่อผู้ดูแลระบบ", "If you do not receive the email, check your spam folder or contact the administrator."),
      ] },
      { h: T("7. แก้ปัญหาที่พบบ่อย", "7. Troubleshooting"), i: [
        T("GPS ไม่ขึ้น / ไม่แม่น: เปิดตำแหน่งในโทรศัพท์ อนุญาตตำแหน่งให้ LINE ออกไปที่โล่งแล้วรอสักครู่", "GPS not showing / inaccurate: turn on location, allow it for LINE, step outdoors and wait a moment."),
        T("\"บัญชีนี้ผูกกับ LINE อื่นไว้แล้ว\": เปลี่ยนโทรศัพท์หรือบัญชี LINE ต้องให้ผู้ดูแลยกเลิกการผูกก่อน แล้วเข้าสู่ระบบใหม่", "\"Linked to another LINE account\": if you changed phone or LINE account, ask the administrator to unlink first, then sign in again."),
        T("ใส่รหัสผิดหลายครั้ง: บัญชีจะถูกล็อกชั่วคราว รอสักครู่แล้วลองใหม่ หรือใช้ \"ลืมรหัสผ่าน\"", "Too many wrong passwords: the account is locked briefly. Wait and try again, or use \"Forgot password\"."),
        T("เปลี่ยนภาษาได้ที่ปุ่ม ไทย | EN มุมจอ", "Switch language with the Thai | EN button on screen."),
      ] },
    ],
    admin: [
      { h: T("1. ภาพรวมวันนี้", "1. Today's overview"), i: [
        T("แสดงจำนวนครูที่มา สาย ลา ราชการ และยังไม่เช็กชื่อ เลือกวันที่ย้อนหลังเพื่อดูได้", "Shows how many teachers are present, late, on leave, on duty or not yet checked in. Pick another date to look back."),
      ] },
      { h: T("2. ข้อมูลเช็กชื่อ (แก้ไขได้ทันที)", "2. Attendance records (direct editing)"), i: [
        T("ผู้ดูแลระบบแก้ไข เพิ่ม หรือลบข้อมูลเช็กชื่อได้เองโดยไม่ต้องขออนุมัติ ทุกการแก้ไขถูกบันทึกในบันทึกกิจกรรม", "Administrators can edit, add or delete attendance records directly without approval; every change is written to the activity log."),
        T("ควรใส่หมายเหตุเหตุผลทุกครั้งที่แก้ย้อนหลัง", "Always add a reason note when correcting past records."),
      ] },
      { h: T("3. คำขอจากครู", "3. Teacher requests"), i: [
        T("ครูที่ลืมเช็กชื่อส่งคำขอแก้ไขย้อนหลังผ่านระบบ ตัวเลขสีแดงบนเมนูคือจำนวนที่รอพิจารณา", "Teachers who forgot to check in submit correction requests; the red badge on the menu shows how many are waiting."),
        T("กด \"พิจารณา\" เพื่ออนุมัติหรือไม่อนุมัติ (ใส่หมายเหตุได้) เมื่ออนุมัติ ระบบบันทึกข้อมูลให้ทันที", "Press \"Review\" to approve or reject (with an optional note). Approving applies the change immediately."),
        T("รองผู้อำนวยการมีบัญชีของตนเอง (เพิ่มได้ที่ตั้งค่า) ใช้พิจารณาคำขอและดูรายงานเท่านั้น และไม่ต้องเช็กชื่อ", "The deputy director has a separate account (added under Settings) used only to review requests and view reports; no check-in is needed."),
      ] },
      { h: T("4. จัดการครู", "4. Managing teachers"), i: [
        T("เพิ่มครูทีละคน หรือนำเข้าจากไฟล์ Excel/CSV (ดาวน์โหลดแบบฟอร์มตัวอย่างได้ในหน้านำเข้า)", "Add teachers one by one or import an Excel/CSV file (a sample template can be downloaded on the import page)."),
        T("ชื่อผู้ใช้คือเลขบัตรประชาชน 13 หลัก ส่วนชาวต่างชาติและนักศึกษาใช้รหัสตัวเลข 4–12 หลัก เช่น 2001 ที่ไม่ซ้ำกัน", "The user name is the 13-digit national ID; foreign staff and students use a unique numeric code of 4–12 digits, e.g. 2001."),
        T("ตั้งรหัสผ่านเริ่มต้นอย่างน้อย 8 ตัว (หรือเว้นว่างให้ระบบสุ่ม) แล้วพิมพ์ใบแจกรหัสให้ครู ครูต้องตั้งรหัสใหม่เองตอนเข้าครั้งแรก", "Set an initial password of at least 8 characters (or leave blank for a random one) and print the credential slips. Teachers must set their own password at first sign-in."),
        T("ห้องประจำชั้นกรอกแยกเป็น ชั้น ม.1–6 และห้อง", "Homeroom is entered as two fields: grade (M.1–6) and room."),
        T("\"ยกเลิกการผูก LINE\" ใช้เมื่อครูเปลี่ยนโทรศัพท์/บัญชี LINE แล้วให้ครูเข้าสู่ระบบใหม่จาก LINE เครื่องใหม่", "\"Unlink LINE\" is used when a teacher changes phone/LINE account; the teacher then signs in again from the new LINE."),
        T("ครูที่ลาออกหรือย้าย ให้ \"ปิดใช้งาน\" (ข้อมูลเก่ายังอยู่) ลบได้เมื่อปิดใช้งานแล้ว และจะลบข้อมูลเช็กชื่อของครูคนนั้นด้วย", "For teachers who leave, use \"Deactivate\" (history is kept). Deleting is possible only after deactivation and also removes that teacher's records."),
      ] },
      { h: T("5. รายงาน", "5. Reports"), i: [
        T("เลือกช่วงวันที่และประเภทรายงาน แล้วพิมพ์หรือดาวน์โหลด Excel โลโก้และชื่อโรงเรียนตั้งได้ที่หน้าตั้งค่า", "Choose a date range and report type, then print or download Excel. The logo and school names are set under Settings."),
      ] },
      { h: T("6. สำรองข้อมูล", "6. Backups"), i: [
        T("ดาวน์โหลดไฟล์สำรองข้อมูลเก็บไว้เป็นระยะ เช่น ทุกสิ้นเดือนหรือสิ้นภาคเรียน", "Download backup files regularly, e.g. at the end of each month or term."),
      ] },
      { h: T("7. ตั้งค่า", "7. Settings"), i: [
        T("ตั้งเวลาเปิดเช็ก เวลาตัดสาย เวลาปิด รัศมีและตำแหน่งเสาธง วันหยุด และชื่อโรงเรียน/ผู้ลงนามในรายงาน", "Set opening, late and closing times, flagpole location and radius, holidays, and school/signatory names for reports."),
        T("เปิด/ปิดการให้ครูส่งคำขอแก้ไขย้อนหลังเองได้ และเพิ่มบัญชีรองผู้อำนวยการ (รหัสผ่านแสดงครั้งเดียว)", "Turn teacher correction requests on/off and add deputy-director accounts (the password is shown only once)."),
      ] },
      { h: T("8. บันทึกกิจกรรม", "8. Activity log"), i: [
        T("ดูประวัติว่าใครทำอะไรเมื่อไร เช่น แก้ข้อมูล อนุมัติคำขอ ยกเลิกการผูก LINE", "See who did what and when, e.g. edits, request decisions, LINE unlinking."),
      ] },
      { h: T("9. ข้อควรระวัง", "9. Good practice"), i: [
        T("อย่าเปิดเผยรหัสผ่านผู้ดูแล และไม่ใช้รหัสผ่านเริ่มต้นเดียวกันทั้งโรงเรียน", "Never share administrator passwords and do not use one initial password for everyone."),
        T("รายงานเป็นเอกสารที่มีข้อมูลส่วนบุคคล เก็บและเผยแพร่เท่าที่จำเป็น", "Reports contain personal data; store and share them only as needed."),
      ] },
    ],
    approver: [
      { h: T("1. คำขอจากครู", "1. Teacher requests"), i: [
        T("หน้าแรกคือรายการคำขอแก้ไขการเช็กชื่อย้อนหลังที่ครูส่งมา ตัวเลขสีแดงคือจำนวนที่รอพิจารณา", "The home page lists correction requests submitted by teachers; the red badge shows how many are pending."),
        T("กด \"พิจารณา\" ตรวจวันที่ สถานะที่ขอ และเหตุผล แล้วเลือก อนุมัติ หรือ ไม่อนุมัติ (ใส่หมายเหตุได้)", "Press \"Review\", check the date, requested status and reason, then Approve or Reject (optionally with a note)."),
        T("เมื่ออนุมัติ ระบบบันทึกสถานะให้ครูทันที และเก็บชื่อผู้พิจารณาไว้เป็นหลักฐาน", "Approving records the status immediately and keeps your name as evidence."),
      ] },
      { h: T("2. ดูภาพรวม ข้อมูล และรายงาน", "2. Viewing overview, records and reports"), i: [
        T("ดูภาพรวมรายวัน ข้อมูลเช็กชื่อ และพิมพ์รายงานได้ แต่แก้ไขข้อมูลหรือจัดการครูไม่ได้", "You can view the daily overview and records and print reports, but cannot edit data or manage teachers."),
      ] },
      { h: T("3. บัญชีของท่าน", "3. Your account"), i: [
        T("เปิดหน้ารองผู้อำนวยการได้จากหน้าเข้าสู่ระบบของครู กดลิงก์ \"สำหรับผู้บริหาร / ผู้ดูแลระบบ →\" ด้านล่างสุด แล้วเข้าสู่ระบบด้วยอีเมลและรหัสผ่าน", "Open the deputy director page from the teacher sign-in page: press \"For deputy director / administrators →\" at the bottom, then sign in with your email and password."),
        T("เข้าสู่ระบบครั้งแรกด้วยรหัสผ่านที่แอดมินให้ ระบบจะบังคับให้ตั้งรหัสผ่านใหม่ของท่านเอง (อย่างน้อย 8 ตัวอักษร) ก่อนใช้งาน", "On first sign-in with the password given by the administrator, you must set your own new password (at least 8 characters) before using the system."),
        T("เปลี่ยนรหัสผ่านได้ภายหลังที่ปุ่มมุมล่างของเมนูด้านซ้าย ท่านไม่ต้องเช็กชื่อ", "You can change your password later with the button at the bottom of the left menu. You do not need to check in."),
      ] },
    ],
  };

  function render(role, lang) {
    const sec = MANUAL[role] || MANUAL.teacher;
    return sec.map((s) => `<div class="card help-sec"><h2>${esc(s.h[lang])}</h2><ul class="help-list">${s.i.map((x) => `<li>${esc(x[lang])}</li>`).join("")}</ul></div>`).join("");
  }
  const TITLE = T("คู่มือการใช้งาน", "User guide");

  // role: "teacher" | "admin" | "approver"; el: container element
  App.mountHelp = (el, role) => {
    let lang = App.lang ? App.lang() : "th";
    const draw = () => {
      el.innerHTML = `<div class="help-top"><h2 class="help-title">📖 ${esc(TITLE[lang])}</h2>
        <div class="help-lang"><button type="button" class="btn btn-sm ${lang === "th" ? "btn-primary" : ""}" data-l="th">ไทย</button><button type="button" class="btn btn-sm ${lang === "en" ? "btn-primary" : ""}" data-l="en">English</button></div></div>${render(role, lang)}`;
      el.querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => { lang = b.dataset.l; draw(); }));
    };
    draw();
    // ปุ่มเปลี่ยนภาษาหลัก (ไทย | EN) ให้คู่มือเปลี่ยนตามด้วย
    const onLang = (e) => {
      if (!document.body.contains(el)) { document.removeEventListener("langchange", onLang); return; }
      lang = e.detail === "en" ? "en" : "th"; draw();
    };
    document.addEventListener("langchange", onLang);
  };
})();

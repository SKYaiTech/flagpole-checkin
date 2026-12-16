// สลับภาษาไทย/อังกฤษ สำหรับหน้าครู (index.html, reset.html)
// แนวคิด: โค้ดหน้าเว็บเขียนข้อความเป็นภาษาไทย แล้วไฟล์นี้แปลข้อความบน DOM (รวมข้อความผิดพลาดจากเซิร์ฟเวอร์)
// เมื่อเลือก English — เพิ่ม/แก้คำแปลได้ที่ EXACT (ข้อความตรงตัว) และ PATTERNS (ข้อความที่มีตัวเลข/ชื่อแทรก)
(function () {
  const KEY = "appLang";
  let lang = "th";
  try { lang = localStorage.getItem(KEY) === "en" ? "en" : "th"; } catch (e) { /* ignore */ }
  const TH = /[฀-๿]/;

  const MON = { "มกราคม": "January", "กุมภาพันธ์": "February", "มีนาคม": "March", "เมษายน": "April", "พฤษภาคม": "May", "มิถุนายน": "June", "กรกฎาคม": "July", "สิงหาคม": "August", "กันยายน": "September", "ตุลาคม": "October", "พฤศจิกายน": "November", "ธันวาคม": "December" };
  const MON_S = { "ม.ค.": "Jan", "ก.พ.": "Feb", "มี.ค.": "Mar", "เม.ย.": "Apr", "พ.ค.": "May", "มิ.ย.": "Jun", "ก.ค.": "Jul", "ส.ค.": "Aug", "ก.ย.": "Sep", "ต.ค.": "Oct", "พ.ย.": "Nov", "ธ.ค.": "Dec" };
  const DAY = { "อาทิตย์": "Sunday", "จันทร์": "Monday", "อังคาร": "Tuesday", "พุธ": "Wednesday", "พฤหัสบดี": "Thursday", "ศุกร์": "Friday", "เสาร์": "Saturday" };
  const DAY_S = { "อา.": "Sun", "จ.": "Mon", "อ.": "Tue", "พ.": "Wed", "พฤ.": "Thu", "ศ.": "Fri", "ส.": "Sat" };
  const ST = { "มา": "Present", "สาย": "Late", "ลากิจ": "Personal leave", "ลาป่วย": "Sick leave", "ราชการ": "Official duty", "ลาคลอด": "Maternity leave", "หมายเหตุ": "Note" };
  const st = (s) => ST[s] || s;

  const EXACT = {
    // ---- ขอแก้ไขการเช็กชื่อ
    "ขอแก้ไขการเช็กชื่อ": "Request attendance correction",
    "ขอแก้ไข": "Request correction",
    "🙋 ลืมเช็กชื่อ? ขอแก้ไขการเช็กชื่อ": "🙋 Forgot to check in? Request a correction",
    "ส่งคำขอถึงรองผู้อำนวยการ": "Send a request to the deputy director",
    "ลืมเช็กชื่อหรือข้อมูลไม่ถูกต้อง? ส่งคำขอถึงรองผู้อำนวยการ ข้อมูลจะเปลี่ยนเมื่อได้รับอนุมัติ ขอได้ย้อนหลังไม่เกิน 60 วัน": "Forgot to check in, or something is wrong? Send a request to the deputy director (e.g. the deputy director). Your record changes once it is approved. You can request corrections up to 60 days back.",
    "วันที่ต้องการแก้ไข": "Date to correct",
    "สถานะที่ถูกต้อง": "Correct status",
    "เวลาที่มาถึง (ไม่บังคับ)": "Arrival time (optional)",
    "ข้อความหมายเหตุ (จำเป็น)": "Note text (required)",
    "เหตุผลที่ขอแก้ไข (จำเป็น)": "Reason for the request (required)",
    "เช่น ลืมเช็กชื่อเพราะติดประชุมนอกสถานที่": "e.g. forgot to check in because I was at an off-site meeting",
    "ส่งคำขอ": "Submit request",
    "ส่งคำขอแล้ว รอรองผู้อำนวยการพิจารณา": "Request sent. Waiting for the deputy director.",
    "คำขอของฉัน": "My requests",
    "ยังไม่มีคำขอ": "No requests yet",
    "รออนุมัติ": "Pending", "อนุมัติแล้ว": "Approved", "ไม่อนุมัติ": "Not approved", "ยกเลิกแล้ว": "Cancelled",
    "ยกเลิกคำขอ": "Cancel request",
    "ยกเลิกคำขอนี้ใช่หรือไม่?": "Cancel this request?",
    "ยกเลิกคำขอแล้ว": "Request cancelled",
    "ผู้ดูแลระบบปิดการขอแก้ไขผ่านระบบ กรุณาติดต่อผู้ดูแลระบบโดยตรง": "Correction requests are turned off. Please contact the administrator directly.",
    "ขอแก้ไขได้เฉพาะวันนี้และวันที่ผ่านมาแล้ว (ถ้าจะลา/ไปราชการล่วงหน้า ใช้เมนู \"แจ้งสถานะ\")": "You can only request corrections for today or past days. To report leave or official duty in advance, use the \"Report status\" menu.",
    "วันที่นี้ก่อนวันเริ่มงานของคุณในระบบ": "This date is before your start date in the system.",
    "วันที่นี้หลังวันสิ้นสุดการใช้งานของคุณในระบบ": "This date is after your end date in the system.",
    "วันที่เลือกเป็นวันหยุด/ไม่ใช่วันทำการ ไม่ต้องเช็กชื่อ": "The selected date is a holiday or not a working day. No check-in needed.",
    "กรุณาพิมพ์ข้อความหมายเหตุ": "Please type the note text.",
    "กรุณาอธิบายเหตุผล เช่น ลืมเช็กชื่อเพราะ…": "Please explain the reason, e.g. I forgot to check in because…",
    "รูปแบบเวลาไม่ถูกต้อง": "Invalid time format",
    "คุณมีคำขอของวันที่เลือกที่รออนุมัติอยู่แล้ว — ยกเลิกคำขอเดิมก่อน หรือรอผลพิจารณา": "You already have a pending request for that date. Cancel it first or wait for the decision.",
    "ส่งคำขอไม่สำเร็จ กรุณาลองใหม่": "Could not send the request. Please try again.",
    "โหลดรายการคำขอไม่สำเร็จ": "Could not load your requests",
    "ไม่พบคำขอนี้": "Request not found",
    "คำขอนี้ได้รับการพิจารณาแล้ว ยกเลิกไม่ได้": "This request has already been decided and cannot be cancelled.",
    // ---- ทั่วไป / หน้าเข้าสู่ระบบ
    "เช็กชื่อครูหน้าเสาธง": "Teacher Flagpole Check-in",
    "กำลังโหลด…": "Loading…",
    "แผนที่จุดเสาธงและตำแหน่งของคุณ": "Map of the flagpole and your location",
    "พิมพ์หมายเหตุ เช่น มาสายเพราะ…": "Type a note, e.g. late because…",
    "เช่น ไปอบรมที่…, ติดธุระที่…": "e.g. attending training at…, errand at…",
    "กรุณาเข้าสู่ระบบ": "Please sign in",
    "เกิดปัญหา": "Something went wrong",
    "ลองใหม่": "Try again",
    "เลขบัตรประชาชน 13 หลัก": "National ID (13 digits)",
    "เลขบัตรประชาชน 13 หลัก หรือรหัสผู้ใช้ (ชาวต่างชาติและนักศึกษา)": "Thai national ID (13 digits) or user code (foreign staff and students)",
    "คู่มือการใช้งาน": "User guide", "สำหรับผู้บริหาร / ผู้ดูแลระบบ →": "For deputy director / administrators →", "← กลับหน้าเข้าสู่ระบบ": "← Back to sign in",
    "กรอกเลขบัตรประชาชน 13 หลัก หรือรหัสผู้ใช้ของคุณ": "Enter your 13-digit national ID or your user code",
    "กรอกเลขบัตรประชาชน 13 หลัก (หรือรหัสผู้ใช้สำหรับชาวต่างชาติและนักศึกษา) และรหัสผ่าน": "Enter your 13-digit national ID (or user code for foreign staff and students) and password",
    "กรอกเลขบัตรประชาชน 13 หลัก หรือรหัสผู้ใช้สำหรับชาวต่างชาติและนักศึกษา": "Enter your 13-digit national ID or your user code",
    "รหัสผ่าน": "Password",
    "แสดง": "Show", "ซ่อน": "Hide",
    "เข้าสู่ระบบ": "Sign in",
    "ลืมรหัสผ่าน?": "Forgot password?",
    "เข้าครั้งแรก ให้ใช้รหัสผ่านชั่วคราวที่ได้รับจากโรงเรียน": "First time? Use the temporary password given by the school.",
    "กรอกเลขบัตรประชาชนให้ครบ 13 หลัก": "Enter all 13 digits of your national ID",
    "กรอกรหัสผ่าน": "Enter your password",
    "กำลังเข้าสู่ระบบ…": "Signing in…",
    "ไม่พบข้อมูลบัญชี LINE (ผู้ดูแลระบบควรตรวจว่า LIFF เปิดสิทธิ์ openid แล้ว)": "LINE account information not found (the administrator should check that LIFF has the openid scope enabled).",
    // ---- ลืมรหัสผ่าน
    "ลืมรหัสผ่าน": "Forgot password",
    "กรอกเลขบัตรประชาชน ระบบจะส่งลิงก์ตั้งรหัสผ่านใหม่ไปที่อีเมลที่ลงทะเบียนไว้กับโรงเรียน": "Enter your national ID. We will email a link to set a new password to the address registered with the school.",
    "ส่งลิงก์ไปที่อีเมล": "Send link to my email",
    "← กลับไปหน้าเข้าสู่ระบบ": "← Back to sign in",
    "ถ้าไม่ได้รับอีเมล ให้ตรวจกล่องจดหมายขยะ หรือติดต่อผู้ดูแลระบบเพื่อรีเซ็ตรหัสให้": "If you don't receive the email, check your spam folder or ask the administrator to reset your password.",
    "กำลังส่ง…": "Sending…",
    // ---- ตั้งรหัสผ่านครั้งแรก + PDPA
    "ครั้งแรกที่เข้าระบบ กรุณาตั้งรหัสผ่านของคุณเอง": "This is your first sign-in. Please set your own password.",
    "กรุณาอ่านและยอมรับข้อตกลงก่อนใช้งาน": "Please read and accept the agreement before using the system.",
    "รหัสผ่านใหม่ (อย่างน้อย 8 ตัวอักษร)": "New password (at least 8 characters)",
    "ยืนยันรหัสผ่านใหม่": "Confirm new password",
    "ข้อตกลงการใช้ข้อมูลส่วนบุคคล": "Personal Data Agreement",
    "เก็บและใช้ข้อมูลของท่านเพื่อ": "collects and uses your information to",
    "บันทึกเวลาปฏิบัติงานของครูหน้าเสาธง": "record teachers' flagpole-assembly attendance",
    "เท่านั้น": "only.",
    "ข้อมูลที่เก็บ: ชื่อ-สกุล ตำแหน่ง อีเมล บัญชี LINE (รหัสผู้ใช้และชื่อที่แสดง) เวลาเช็กชื่อ และตำแหน่ง GPS ณ ขณะกดเช็กชื่อ": "Data collected: name, position, email, LINE account (user ID and display name), check-in time, and GPS location at the moment you check in.",
    "ระบบไม่ติดตามตำแหน่งของท่านตลอดเวลา อ่านตำแหน่งเฉพาะตอนเปิดหน้าเช็กชื่อและตอนกดเช็กชื่อ": "The system does not track your location continuously. It reads your location only while the check-in page is open and when you check in.",
    "เลขบัตรประชาชนใช้ยืนยันตัวตนเท่านั้น และถูกเก็บในรูปแบบเข้ารหัส ไม่แสดงเต็มในรายงาน": "Your national ID is used only to verify your identity, is stored in encrypted form, and is never shown in full in reports.",
    "ผู้ที่เห็นข้อมูล: ผู้ดูแลระบบและผู้บริหารของโรงเรียน ส่วนครูเห็นเฉพาะข้อมูลของตนเอง": "Who can see the data: the system administrator and school management. Teachers see only their own data.",
    "ท่านมีสิทธิ์ขอเข้าถึง แก้ไข หรือลบข้อมูลของท่าน โดยติดต่อผู้ดูแลระบบของโรงเรียน": "You may request access to, correction of, or deletion of your data by contacting the school's system administrator.",
    "ข้าพเจ้าได้อ่านและยอมรับข้อตกลงข้างต้น": "I have read and accept the agreement above",
    "บันทึกและเริ่มใช้งาน": "Save and start",
    "ยอมรับและเริ่มใช้งาน": "Accept and start",
    "กรุณาติ๊กยอมรับข้อตกลงก่อน": "Please tick the box to accept the agreement first",
    "รหัสผ่านต้องยาวอย่างน้อย 8 ตัวอักษร": "Password must be at least 8 characters",
    "รหัสผ่านทั้งสองช่องไม่ตรงกัน": "The two passwords do not match",
    "กำลังบันทึก…": "Saving…",
    "ตั้งรหัสผ่านเรียบร้อย ยินดีต้อนรับ": "Password set. Welcome!",
    // ---- แท็บ
    "เช็กชื่อ": "Check-in", "ประวัติ": "History", "แจ้งสถานะ": "Report status", "โปรไฟล์": "Profile",
    // ---- GPS
    "ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง — กรุณาเปิดสิทธิ์ตำแหน่งให้แอป LINE (iPhone: ตั้งค่า > LINE > ตำแหน่ง | Android: ตั้งค่า > แอป > LINE > สิทธิ์ > ตำแหน่ง) แล้วเปิดหน้านี้ใหม่": "Location permission was denied. Please allow location for the LINE app (iPhone: Settings > LINE > Location | Android: Settings > Apps > LINE > Permissions > Location), then reopen this page.",
    "หาตำแหน่งไม่ทันเวลา ลองเดินไปที่โล่งแจ้งแล้วกดใหม่": "Could not get your location in time. Try moving to an open area and tap again.",
    "อ่านตำแหน่ง GPS ไม่ได้ กรุณาเปิดบริการตำแหน่งในโทรศัพท์แล้วลองใหม่": "Could not read your GPS location. Please turn on Location services on your phone and try again.",
    "ยังหาตำแหน่งไม่ได้ — ตรวจว่าเปิด GPS ไว้หรือยัง": "Still can't find your location. Check that GPS is turned on.",
    "⚠️ ต้องเปิด GPS ก่อนจึงจะเช็กชื่อได้": "⚠️ Turn on GPS before you can check in",
    "ถ้าทำแล้วยังไม่ได้ ให้ปิดแอป LINE แล้วเปิดลิงก์เช็กชื่อใหม่ หรือลองยืนในที่โล่ง": "If it still doesn't work, close the LINE app and open the check-in link again, or try standing in an open area.",
    "ผู้ดูแลระบบยังไม่ได้ตั้งจุดเสาธง": "The administrator has not set the flagpole location yet",
    "กำลังหาตำแหน่ง…": "Finding your location…",
    "อยู่ในพื้นที่เสาธง": "You are in the flagpole area",
    "อยู่นอกพื้นที่เสาธง": "You are outside the flagpole area",
    "จุดเสาธง": "Flagpole", "คุณอยู่ที่นี่": "You are here",
    "อุปกรณ์นี้ไม่รองรับ GPS": "This device does not support GPS",
    "ลองหาตำแหน่งใหม่": "Retry location",
    // ---- หน้าเช็กชื่อ
    "วันนี้ไม่ใช่วันทำการ": "Today is not a working day",
    "ยังไม่ได้เช็กชื่อ": "Not checked in yet",
    "สถานะวันนี้": "Today's status",
    "✋ เช็กชื่อ": "✋ Check in",
    "บันทึกหมายเหตุ": "Save note",
    "หมายเหตุของวันนี้": "Today's note",
    "บัญชีนี้ยังไม่ได้ผูกกับ LINE จึงยังเช็กชื่อไม่ได้": "This account is not linked to LINE yet, so you can't check in.",
    "ผูกบัญชี LINE นี้เข้ากับระบบ": "Link this LINE account to the system",
    "กรุณาเปิดระบบผ่านแอป LINE แล้วเข้าสู่ระบบอีกครั้ง": "Please open the system in the LINE app and sign in again.",
    "กำลังผูก…": "Linking…", "ผูกบัญชี LINE แล้ว": "LINE account linked",
    "ครูแจ้งเอง": "Reported by you", "ผู้ดูแลระบบบันทึกให้": "Recorded by the administrator", "ผู้ดูแลบันทึก": "Recorded by admin",
    "เช็กชื่อเรียบร้อยแล้ว ขอบคุณครับ/ค่ะ": "You're checked in. Thank you!",
    "ลา / ไปราชการ / มีเหตุจำเป็น?": "On leave / official duty / have a reason?",
    "📝 ลา / ไปราชการ / แจ้งสถานะ": "📝 Leave / Official duty / Report status",
    "แจ้งล่วงหน้าหรือแจ้งวันนี้ได้": "You can report in advance or for today",
    "วันนี้คุณแจ้งสถานะ:": "Today you reported:",
    "ผู้ดูแลระบบบันทึกสถานะวันนี้:": "The administrator recorded today's status:",
    "ยกเลิกการแจ้ง": "Cancel report",
    "หากต้องการแก้ไขให้ติดต่อผู้ดูแลระบบ": "To change it, please contact the administrator.",
    "ยกเลิกการแจ้งสถานะของวันนี้ใช่หรือไม่?": "Cancel today's status report?",
    "บันทึกหมายเหตุแล้ว": "Note saved",
    "กำลังเช็กชื่อ…": "Checking in…",
    "คุณเช็กชื่อไว้แล้ว": "You have already checked in",
    "เช็กชื่อสำเร็จ": "Checked in successfully",
    // ---- ประวัติ
    "ไม่ได้เช็กชื่อ": "Missed", "ยังไม่เช็ก": "Not yet", "วันหยุด": "Holiday",
    "ยังไม่มีข้อมูลในเดือนนี้": "No data for this month",
    // ---- แจ้งสถานะ
    "แจ้งล่วงหน้าหรือแจ้งในวันนั้นได้ (ย้อนหลังต้องติดต่อผู้ดูแลระบบ) ระบบข้ามวันหยุดและวันเสาร์-อาทิตย์ให้อัตโนมัติ": "You can report in advance or on the day itself (for past dates, contact the administrator). Holidays and weekends are skipped automatically.",
    "สถานะ": "Status",
    "ตั้งแต่วันที่": "From date",
    "ถึงวันที่": "To date",
    "(ถ้าหลายวัน)": "(if several days)",
    "หมายเหตุ (พิมพ์ข้อความแจ้ง)": "Note (type a message)",
    "หมายเหตุ (ไม่บังคับ)": "Note (optional)",
    "ข้อความที่ต้องการแจ้ง (จำเป็น)": "Message (required)",
    "ส่งแจ้ง": "Submit",
    "รายการที่แจ้งไว้ (วันนี้และล่วงหน้า)": "Your reports (today and upcoming)",
    "ไม่มีรายการ": "No items",
    "ยกเลิก": "Cancel", "ยกเลิกแล้ว": "Cancelled",
    // ---- โปรไฟล์
    "ข้อมูลของฉัน": "My information",
    "ชื่อ-สกุล": "Name", "ตำแหน่ง": "Position", "กลุ่มสาระ/ฝ่าย": "Department", "ห้องประจำชั้น": "Homeroom", "คู่มือ": "Guide", "🔑 สำหรับรองผู้อำนวยการ / ผู้ดูแลระบบ": "🔑 For deputy director / administrator", "📖 คู่มือการใช้งาน": "📖 User guide", "← กลับไปหน้าเข้าสู่ระบบ": "← Back to sign in", "ชั้น ม. / ห้อง ประจำชั้น": "Homeroom (grade / room)",
    "เลขบัตร": "National ID", "อีเมล": "Email", "บัญชี LINE": "LINE account",
    "ผูกแล้ว": "Linked", "ยังไม่ผูก": "Not linked",
    "ต้องการแก้ไขข้อมูลหรือเปลี่ยนโทรศัพท์/บัญชี LINE ให้ติดต่อผู้ดูแลระบบ": "To change your details, phone, or LINE account, please contact the administrator.",
    "เปลี่ยนรหัสผ่าน": "Change password",
    "รหัสผ่านปัจจุบัน": "Current password",
    "ออกจากระบบ": "Sign out",
    "ปกติไม่ต้องออกจากระบบ ระบบจะจำบัญชี LINE ของคุณไว้": "You normally don't need to sign out. The system remembers your LINE account.",
    "รหัสผ่านใหม่ต้องยาวอย่างน้อย 8 ตัวอักษร": "The new password must be at least 8 characters",
    "รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน": "The two new passwords do not match",
    "เปลี่ยนรหัสผ่านแล้ว": "Password changed",
    // ---- เครือข่าย
    "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่": "Cannot reach the server. Check your internet connection and try again.",
    "เรียกใช้ฟังก์ชันไม่สำเร็จ": "The request failed",
    // ---- หน้ารีเซ็ตรหัสผ่าน (reset.html)
    "ตั้งรหัสผ่านใหม่": "Set a new password",
    "กำลังตรวจสอบลิงก์…": "Checking the link…",
    "ลิงก์ใช้ไม่ได้": "This link can't be used",
    "ไปหน้าเข้าสู่ระบบ": "Go to sign in",
    "บันทึกรหัสผ่านใหม่": "Save new password",
    "ตั้งรหัสผ่านเรียบร้อย": "Password set successfully",
    "ใช้รหัสผ่านใหม่เข้าสู่ระบบได้ทันที": "You can sign in with your new password right away.",
    "ผู้ดูแลระบบให้เข้าที่หน้า admin.html": "Administrators: sign in at admin.html",
    "ลิงก์หมดอายุหรือไม่ถูกต้อง": "The link has expired or is invalid",
    "กรุณากลับไปหน้าเข้าสู่ระบบ แล้วกด \"ลืมรหัสผ่าน\" เพื่อขอลิงก์ใหม่ (ลิงก์ใช้ได้ครั้งเดียว และมีอายุจำกัด)": "Please go back to the sign-in page and tap \"Forgot password\" to request a new link (a link can be used only once and expires).",
    "ลิงก์หมดอายุหรือถูกใช้ไปแล้ว": "The link has expired or has already been used",
    "ไม่พบข้อมูลการรีเซ็ตรหัสผ่าน กรุณาเปิดลิงก์จากอีเมลอีกครั้ง": "No password-reset information found. Please open the link from your email again.",
    "รหัสผ่านต้องยาวอย่างน้อย 8 ตัวอักษร": "Password must be at least 8 characters",
    "ห้ามใช้เลขบัตรประชาชนเป็นรหัสผ่าน": "Do not use your national ID as your password",
    "รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสเดิม": "The new password must be different from the old one",
    // ---- ข้อความจากเซิร์ฟเวอร์ (auth / teacher)
    "กรอกเลขบัตรประชาชน 13 หลัก และรหัสผ่าน": "Enter your 13-digit national ID and password",
    "กรอกเลขบัตรประชาชน 13 หลัก": "Enter your 13-digit national ID",
    "เลขบัตรประชาชนหรือรหัสผ่านไม่ถูกต้อง": "National ID or password is incorrect",
    "ตรวจสอบบัญชี LINE ไม่ผ่าน": "LINE account verification failed",
    "เซสชัน LINE หมดอายุ กรุณาเปิดระบบใหม่อีกครั้ง": "Your LINE session has expired. Please reopen the system.",
    "ไม่พบข้อมูลบัญชี LINE กรุณาเปิดระบบผ่านแอป LINE": "LINE account information not found. Please open the system in the LINE app.",
    "ไม่พบข้อมูลบัญชี LINE กรุณาเปิดระบบผ่านแอป LINE แล้วลองใหม่": "LINE account information not found. Please open the system in the LINE app and try again.",
    "บัญชี LINE นี้ถูกผูกกับครูท่านอื่นไปแล้ว ติดต่อผู้ดูแลระบบ": "This LINE account is already linked to another teacher. Please contact the administrator.",
    "บัญชีครูนี้ผูกกับ LINE อื่นไว้แล้ว หากเปลี่ยนโทรศัพท์หรือบัญชี LINE ให้ติดต่อผู้ดูแลระบบเพื่อยกเลิกการผูก": "This teacher account is linked to a different LINE account. If you changed phones or LINE accounts, contact the administrator to unlink it.",
    "บัญชี LINE นี้ไม่ตรงกับบัญชีครูที่เข้าสู่ระบบ": "This LINE account does not match the signed-in teacher",
    "บัญชีนี้ยังไม่ได้ผูกกับ LINE กรุณาเปิดระบบผ่านแอป LINE แล้วเข้าสู่ระบบอีกครั้ง": "This account is not linked to LINE. Please open the system in the LINE app and sign in again.",
    "บันทึกการผูกบัญชี LINE ไม่สำเร็จ กรุณาลองใหม่": "Could not save the LINE link. Please try again.",
    "สร้างเซสชันไม่สำเร็จ กรุณาเข้าสู่ระบบด้วยรหัสผ่าน": "Could not start the session. Please sign in with your password.",
    "หากข้อมูลถูกต้อง ระบบได้ส่งลิงก์ตั้งรหัสผ่านใหม่ไปยังอีเมลที่ลงทะเบียนไว้กับโรงเรียนแล้ว กรุณาตรวจสอบกล่องจดหมายและจดหมายขยะ": "If the information is correct, a link to set a new password has been sent to the email registered with the school. Please check your inbox and spam folder.",
    "ส่งอีเมลไม่สำเร็จ (อาจส่งถี่เกินไปหรือระบบอีเมลมีปัญหา) กรุณารอสักครู่แล้วลองใหม่ หรือติดต่อผู้ดูแลระบบ": "Could not send the email (too many requests or an email system problem). Please wait a moment and try again, or contact the administrator.",
    "เกิดข้อผิดพลาดของระบบ กรุณาลองใหม่อีกครั้ง": "A system error occurred. Please try again.",
    "ไม่รู้จักคำสั่ง": "Unknown request",
    "กรุณาเข้าสู่ระบบใหม่": "Please sign in again",
    "ไม่พบบัญชีครูที่ใช้งานอยู่": "No active teacher account found",
    "ผู้ดูแลระบบยังไม่ได้ตั้งจุดเสาธง กรุณาแจ้งผู้ดูแลระบบ": "The administrator has not set the flagpole location yet. Please let the administrator know.",
    "วันนี้ไม่ใช่วันทำการ ไม่ต้องเช็กชื่อ": "Today is not a working day. No check-in needed.",
    "อ่านตำแหน่ง GPS ไม่ได้ กรุณาเปิดตำแหน่งแล้วลองใหม่": "Could not read your GPS location. Please turn on location and try again.",
    "บันทึกการเช็กชื่อไม่สำเร็จ กรุณาลองใหม่": "Could not save your check-in. Please try again.",
    "สถานะไม่ถูกต้อง": "Invalid status",
    "กรุณาพิมพ์หมายเหตุ": "Please type a note",
    "รูปแบบวันที่ไม่ถูกต้อง": "Invalid date format",
    "แจ้งย้อนหลังไม่ได้ หากต้องการแก้ไขข้อมูลย้อนหลังให้ติดต่อผู้ดูแลระบบ": "You can't report for past dates. To correct past records, contact the administrator.",
    "วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่มต้น": "The end date must not be before the start date",
    "ช่วงวันที่ที่เลือกไม่มีวันทำการ": "The selected dates contain no working days",
    "บันทึกไม่สำเร็จ กรุณาลองใหม่": "Could not save. Please try again.",
    "ยกเลิกได้เฉพาะรายการของวันนี้หรือล่วงหน้า": "You can only cancel reports for today or future dates",
    "ช่วงวันที่ยาวเกินไป": "The date range is too long",
    "ยกเลิกไม่สำเร็จ กรุณาลองใหม่": "Could not cancel. Please try again.",
    "ไม่พบรายการที่ยกเลิกได้ (ยกเลิกได้เฉพาะรายการที่ครูแจ้งเอง)": "No cancellable items found (you can only cancel items you reported yourself).",
    "เพิ่มหมายเหตุได้เฉพาะวันนี้และย้อนหลังไม่เกิน 7 วัน": "You can add a note only for today or up to 7 days back",
    "รายการนี้เป็นหมายเหตุ ต้องมีข้อความ": "This item is a note and must contain text",
    "กรุณายอมรับข้อตกลงการใช้ข้อมูลส่วนบุคคลก่อน": "Please accept the personal data agreement first",
    "กรุณายอมรับข้อตกลงก่อน": "Please accept the agreement first",
    "รหัสผ่านปัจจุบันไม่ถูกต้อง": "The current password is incorrect",
    "รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิมหรือรหัสชั่วคราว": "The new password must differ from your old or temporary password",
    "รหัสผ่านยาวเกินไป (ไม่เกิน 72 ตัวอักษร)": "Password is too long (max 72 characters)",
    "เปลี่ยนรหัสผ่านไม่สำเร็จ กรุณาลองใหม่": "Could not change the password. Please try again.",
  };

  // [regex, replacer] — ใช้กับข้อความที่มีตัวเลข/ชื่อแทรก
  const mDate = (d, mon, y) => `${d} ${MON_S[mon] || MON[mon] || mon} ${y}`;
  const PATTERNS = [
    [/^ม\.(\d) ห้อง (\d+)$/, (m) => `Grade ${m[1]} Room ${m[2]}`],
    [/^ม\.(\d)$/, (m) => `Grade ${m[1]}`],
    [/^เหตุผล: (.*)$/s, (m) => `Reason: ${m[1]}`],
    [/^รองผู้อำนวยการ: (.*)$/s, (m) => `Deputy director: ${m[1]}`],
    [/^ขอแก้ไขย้อนหลังได้ไม่เกิน (\d+) วัน หากเกินกว่านี้ให้ติดต่อผู้ดูแลระบบ$/, (m) => `You can request corrections up to ${m[1]} days back. For older dates, contact the administrator.`],
    [/^วันนี้ยังเช็กชื่อหรือแจ้งสถานะได้ที่หน้าหลัก \(ขอแก้ไขได้หลัง (\d{1,2}:\d{2}) น\.\)$/, (m) => `You can still check in or report your status on the home screen today (corrections open after ${m[1]}).`],
    [/^มีคำขอที่รออนุมัติได้พร้อมกันไม่เกิน (\d+) รายการ$/, (m) => `You can have at most ${m[1]} pending requests at a time.`],
    [/^เปิดการเชื่อมต่อ LINE ไม่สำเร็จ: (.*)$/s, (m) => `Could not connect to LINE: ${m[1]}`],
    [/^เข้าสู่ระบบไม่สำเร็จ: (.*)$/s, (m) => `Sign-in failed: ${tr(m[1])}`],
    [/^โหลดข้อมูลไม่สำเร็จ: (.*)$/s, (m) => `Could not load data: ${m[1]}`],
    [/^เซิร์ฟเวอร์ตอบกลับผิดปกติ \((.*)$/s, (m) => `The server returned an unexpected response (${m[1]}`],
    [/^\(ตรวจว่าได้ปิด Verify JWT ของ Edge Function แล้ว\)$/, () => "(Check that Verify JWT is turned off for the Edge Function.)"],
    [/^สวัสดี (.*)$/s, (m) => `Hello, ${m[1]}`],
    [/^สัญญาณ GPS ยังไม่แม่น \(คลาดเคลื่อน ±(\d+) ม\.\) รอสักครู่…$/, (m) => `GPS signal not accurate enough yet (±${m[1]} m). Please wait…`],
    [/^ห่างจุดเสาธงประมาณ (\d+) ม\. \(±(\d+) ม\.\)$/, (m) => `About ${m[1]} m from the flagpole (±${m[2]} m)`],
    [/^ห่างประมาณ (\d+) ม\. \(ต้องไม่เกิน (\d+) ม\.\)$/, (m) => `About ${m[1]} m away (must be within ${m[2]} m)`],
    [/^วันนี้เป็นวันหยุด \((.*)\) — ไม่ต้องเช็กชื่อ$/s, (m) => `Today is a holiday (${m[1]}) — no check-in needed`],
    [/^วันนี้ไม่ใช่วันทำการ — ไม่ต้องเช็กชื่อ$/, () => "Today is not a working day — no check-in needed"],
    [/^วันนี้เป็นวันหยุด \((.*)\)$/s, (m) => `Today is a holiday (${m[1]})`],
    [/^เวลา (\d{1,2}:\d{2}) น\.( · ห่างเสาธง (\d+) ม\.)?$/, (m) => `Time ${m[1]}${m[3] ? ` · ${m[3]} m from the flagpole` : ""}`],
    [/^หมายเหตุ: (.*)$/s, (m) => `Note: ${m[1]}`],
    [/^เข้าแถว (\d{1,2}:\d{2})–(\d{1,2}:\d{2}) น\. · สายหลัง (\d{1,2}:\d{2}) น\.$/, (m) => `Assembly ${m[1]}–${m[2]} · Late after ${m[3]}`],
    [/^วันนี้มีสถานะ "(.+)" อยู่แล้ว หากต้องการแก้ไขให้ติดต่อผู้ดูแลระบบ$/s, (m) => `Today's status is already "${st(m[1])}". To change it, contact the administrator.`],
    [/^ไม่ได้เช็ก (\d+)$/, (m) => `Missed ${m[1]}`],
    [/^(มา|สาย|ลากิจ|ลาป่วย|ราชการ|ลาคลอด|หมายเหตุ) (\d+)$/, (m) => `${st(m[1])} ${m[2]}`],
    [/^บันทึกไม่สำเร็จ: (.*)$/s, (m) => `Could not save: ${m[1]}`],
    [/^\((\d+) วัน\)$/, (m) => `(${m[1]} day${m[1] === "1" ? "" : "s"})`],
    [/^บันทึกแล้ว (\d+) วัน(?: · ข้าม (\d+) วัน: (.*))?$/s, (m) => `Saved ${m[1]} day${m[1] === "1" ? "" : "s"}` + (m[2] ? ` · skipped ${m[2]} day${m[2] === "1" ? "" : "s"}: ${m[3]}` : "")],
    [/^ยกเลิกการแจ้ง(.+) (\d+) วัน ใช่หรือไม่\?$/s, (m) => `Cancel your "${st(m[1])}" report for ${m[2]} day${m[2] === "1" ? "" : "s"}?`],
    [/^มีบันทึก "(.+)" อยู่แล้ว$/s, (m) => `Already has a "${st(m[1])}" record`],
    [/^ใส่รหัสผิดหลายครั้ง ระบบล็อกชั่วคราว ลองใหม่ได้ในอีก (\d+) นาที หรือกด "ลืมรหัสผ่าน"$/, (m) => `Too many wrong attempts. Temporarily locked — try again in ${m[1]} minute(s), or tap "Forgot password".`],
    [/^ยังไม่ถึงเวลาเช็กชื่อ \(เปิดเวลา (\d{1,2}:\d{2}) น\.\)$/, (m) => `It's not time to check in yet (opens at ${m[1]}).`],
    [/^หมดเวลาเช็กชื่อแล้ว \(ปิดเวลา (\d{1,2}:\d{2}) น\.\) หากมาปฏิบัติงานให้แจ้งผู้ดูแลระบบบันทึกให้$/, (m) => `Check-in has closed (closed at ${m[1]}). If you were at work, ask the administrator to record it for you.`],
    [/^วันนี้เป็นวันหยุด(?: \((.*?)\))? ไม่ต้องเช็กชื่อ$/s, (m) => `Today is a holiday${m[1] ? ` (${m[1]})` : ""}. No check-in needed.`],
    [/^วันนี้มีบันทึกสถานะ "(.+)" อยู่แล้ว หากต้องการแก้ไขให้ติดต่อผู้ดูแลระบบ$/s, (m) => `You already have a "${st(m[1])}" record today. To change it, contact the administrator.`],
    [/^สัญญาณ GPS ยังไม่แม่นพอ \(คลาดเคลื่อนประมาณ (\d+) ม\. ต้องไม่เกิน (\d+) ม\.\) ลองเดินไปที่โล่งแล้วกดใหม่$/, (m) => `GPS signal is not accurate enough (about ±${m[1]} m; must be within ${m[2]} m). Try moving to an open area and tap again.`],
    [/^คุณอยู่นอกพื้นที่เช็กชื่อ \(ห่างจุดเสาธงประมาณ (\d+) ม\. อนุญาตไม่เกิน (\d+) ม\.\)$/, (m) => `You are outside the check-in area (about ${m[1]} m from the flagpole; allowed within ${m[2]} m).`],
    [/^เลือกช่วงวันที่ได้ไม่เกิน (\d+) วันต่อครั้ง$/, (m) => `You can select at most ${m[1]} days at a time`],
    [/^บันทึกสถานะไม่สำเร็จ: (.*)$/s, (m) => `Could not save status: ${m[1]}`],
    [/^บันทึกรหัสผ่านแล้ว แต่โหลดข้อมูลไม่สำเร็จ: (.*?) — .*$/s, (m) => `Your password was saved but data could not be loaded: ${m[1]} — close and reopen the link, then sign in with your new password.`],
    [/^ระบบยังไม่ได้ตั้งค่า (\S+) ใน Secrets$/, (m) => `The system is not configured yet (${m[1]} missing in Secrets). Please contact the administrator.`],
    [/^ระบบยังไม่บันทึกสถานะการตั้งรหัสผ่าน \((.*)\) กรุณาแจ้งผู้ดูแลระบบ$/s, (m) => `The system has not recorded your password status (${m[1]}). Please tell the administrator.`],
    [/^เซิร์ฟเวอร์ตอบกลับผิดปกติ$/, () => "The server returned an unexpected response"],
  ];

  // ---- แปลวันที่แบบไทย (พ.ศ.) → อังกฤษ (ค.ศ.)
  const monRe = Object.keys(MON).join("|"), monSRe = Object.keys(MON_S).map((s) => s.replace(/\./g, "\\.")).join("|");
  const dayRe = Object.keys(DAY).join("|"), dayShortRe = Object.keys(DAY_S).map((s) => s.replace(/\./g, "\\.")).join("|");
  const by = (y) => (y.length === 4 ? String(+y - 543) : String(((+y - 43) % 100 + 100) % 100).padStart(2, "0"));
  function dates(s) {
    s = s.replace(new RegExp(`(${dayRe})ที่ (\\d{1,2}) (${monRe}) (\\d{4})`, "g"), (m, wd, d, mo, y) => `${DAY[wd]}, ${d} ${MON[mo]} ${by(y)}`);
    s = s.replace(new RegExp(`(${dayShortRe}) (\\d{1,2}) (${monSRe})(?: (\\d{2,4}))?`, "g"), (m, wd, d, mo, y) => `${DAY_S[wd]} ${d} ${MON_S[mo]}${y ? " " + by(y) : ""}`);
    s = s.replace(new RegExp(`(\\d{1,2}) (${monRe}) (\\d{4})`, "g"), (m, d, mo, y) => `${d} ${MON[mo]} ${by(y)}`);
    s = s.replace(new RegExp(`(\\d{1,2}) (${monSRe}) (\\d{2,4})`, "g"), (m, d, mo, y) => `${d} ${MON_S[mo]} ${by(y)}`);
    s = s.replace(new RegExp(`(\\d{1,2}) (${monSRe})(?! \\d)`, "g"), (m, d, mo) => `${d} ${MON_S[mo]}`);
    s = s.replace(new RegExp(`^(${monRe}) (\\d{4})$`), (m, mo, y) => `${MON[mo]} ${by(y)}`);
    return s;
  }
  function units(s) {
    return s.replace(/(\d{1,2}:\d{2})(?::\d{2})? น\./g, "$1").replace(/(\d) ม\./g, "$1 m").replace(/(\d+) วัน(?![฀-๿])/g, (m, n) => `${n} day${n === "1" ? "" : "s"}`);
  }

  function tr(s) {
    if (!s || !TH.test(s)) return s;
    const lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], core = s.trim();
    if (!core) return s;
    let out;
    if (Object.prototype.hasOwnProperty.call(EXACT, core)) out = EXACT[core];
    else if (ST[core]) out = ST[core];
    else {
      for (const [re, fn] of PATTERNS) { const m = core.match(re); if (m) { out = fn(m); break; } }
      if (out === undefined) out = core;
    }
    out = units(dates(out));
    return out === core ? s : lead + out + tail;
  }

  // ---------------------------------------------------------------- ใช้งานบน DOM
  const nodeRec = new WeakMap();       // text node → { orig, out }
  const attrRec = new WeakMap();       // element → { attr: {orig, out} }
  const ATTRS = ["placeholder", "title", "aria-label", "alt"];
  let busy = false;

  function doText(n) {
    const v = n.nodeValue, rec = nodeRec.get(n);
    if (rec && v === rec.out) return;
    if (lang !== "en") { nodeRec.delete(n); return; }
    const out = tr(v);
    if (out !== v) { nodeRec.set(n, { orig: v, out }); n.nodeValue = out; } else nodeRec.delete(n);
  }
  function doAttrs(el) {
    if (!el.getAttribute) return;
    let rec = attrRec.get(el);
    for (const a of ATTRS) {
      const v = el.getAttribute(a); if (v == null) continue;
      const r = rec && rec[a];
      if (r && v === r.out) continue;
      if (lang !== "en") { if (rec) delete rec[a]; continue; }
      const out = tr(v);
      if (out !== v) { if (!rec) { rec = {}; attrRec.set(el, rec); } rec[a] = { orig: v, out }; el.setAttribute(a, out); } else if (rec) delete rec[a];
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    if (root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    let n; while ((n = w.nextNode())) { if (n.nodeType === 3) { if (n.parentNode && !/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) doText(n); } else doAttrs(n); }
  }
  function restore(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    let n; while ((n = w.nextNode())) {
      if (n.nodeType === 3) { const r = nodeRec.get(n); if (r && n.nodeValue === r.out) n.nodeValue = r.orig; nodeRec.delete(n); }
      else { const rec = attrRec.get(n); if (rec) for (const a of Object.keys(rec)) { if (n.getAttribute(a) === rec[a].out) n.setAttribute(a, rec[a].orig); } attrRec.delete(n); }
    }
  }
  const origTitle = { v: null };
  function doTitle() {
    if (origTitle.v === null) origTitle.v = document.title;
    if (lang === "en") { const o = origTitle.v; const t = tr(o); if (t !== document.title) document.title = t; } else if (origTitle.v !== null && document.title !== origTitle.v) document.title = origTitle.v;
  }

  const obs = new MutationObserver((muts) => {
    if (busy) return; busy = true;
    try {
      for (const m of muts) {
        if (m.type === "childList") m.addedNodes.forEach((n) => walk(n));
        else if (m.type === "characterData") doText(m.target);
        else if (m.type === "attributes") doAttrs(m.target);
      }
    } finally { busy = false; }
  });
  function start() {
    document.documentElement.lang = lang;
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (lang === "en") { busy = true; walk(document.body); busy = false; }
    doTitle(); mountButton();
  }

  // window.confirm ที่เป็นข้อความไทย
  const _confirm = window.confirm.bind(window);
  window.confirm = (msg) => _confirm(lang === "en" ? tr(String(msg)) : msg);

  // ปุ่มสลับภาษา
  function mountButton() {
    if (document.getElementById("langBtn")) return;
    const b = document.createElement("button");
    b.id = "langBtn"; b.type = "button"; b.setAttribute("aria-label", "Language");
    b.onclick = () => setLang(lang === "en" ? "th" : "en");
    document.body.appendChild(b); paintButton();
  }
  function paintButton() {
    const b = document.getElementById("langBtn"); if (!b) return;
    b.innerHTML = lang === "en" ? `<b>EN</b> | ไทย` : `<b>ไทย</b> | EN`;
  }
  function setLang(l) {
    lang = l === "en" ? "en" : "th";
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang;
    busy = true;
    try { if (lang === "en") walk(document.body); else restore(document.body); } finally { busy = false; }
    doTitle(); paintButton();
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  window.App = window.App || {};
  App.lang = () => lang; App.setLang = setLang; App.tr = tr; App.isEn = () => lang === "en";
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

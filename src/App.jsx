// 🔹 นำเข้า useState จาก React (แม้ในโค้ดนี้ยังไม่ได้ใช้ แต่เตรียมไว้ใช้ต่อไปได้)
import { useState } from 'react'

// 🔹 นำเข้ารูปโลโก้ React และ Vite (ตอนนี้ยังไม่ได้แสดงผลในหน้านี้)
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

// 🔹 นำเข้าไฟล์ CSS สำหรับตกแต่งหน้าของคอมโพเนนต์นี้
import './App.css'


// 🔹 ฟังก์ชันหลักของแอป (Component หลักชื่อว่า App)
function App() {
  // 🔸 ตรงนี้คือส่วน UI ที่จะแสดงบนหน้าเว็บ
  // 🔸 container = คลาสของ Bootstrap ช่วยจัดระยะขอบซ้าย-ขวาให้อยู่ตรงกลาง
    // 🔸 mt-4 = margin-top 4 (เว้นระยะด้านบน)
  return (
    <div className="container mt-4">
      {/* หัวข้อใหญ่ */}
      <h1>ทดสอบการติดตั้ง Bootstrap</h1>

      {/* ข้อความแนะนำ */}
      <p>ถ้าปุ่มด้านล่างเป็นสีน้ำเงิน แสดงว่าติดตั้งสำเร็จ!</p>

      {/* ปุ่ม Bootstrap สีฟ้า (class: btn btn-primary) */}
      <button className="btn btn-primary">
        ติดตั้งสำเร็จ!
      </button>
    </div>
  )
}

// 🔹 ส่งออก (export) คอมโพเนนต์ App เพื่อให้ไฟล์ main.jsx นำไปแสดงผล
export default App

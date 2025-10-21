// frontend/src/api/axios.js
import axios from 'axios';

// สร้าง instance หลักสำหรับเรียก API ภายในระบบ (ต้องมี Token)
// - baseURL: ชี้ไปที่แบ็กเอนด์ของเรา
const api = axios.create({
    baseURL: 'http://localhost:5000/api/v1',
});

// NEW: สร้าง instance แยกสำหรับ Public API (เช่น หน้า Public สมัครงาน/ดูประกาศ)
// - ไม่มีการแนบ Token ใดๆ ทั้งสิ้น
const publicApi = axios.create({
    baseURL: 'http://localhost:5000/api/v1',
});

// ─────────────────────────────────────────────────────────────────────────────
// Request Interceptor (สำหรับ 'api'):
// - ทำงานก่อนส่ง request ออกไป
// - ไปดึง token จาก localStorage แล้วแนบใน Header: Authorization: Bearer <token>
// - ถ้าไม่มี token ก็ปล่อยผ่าน (บาง endpoint อาจไม่ต้องใช้)
// ─────────────────────────────────────────────────────────────────────────────
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');       // ดึง token ที่เก็บไว้หลังล็อกอิน
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // แนบ token ไปกับทุก request
        }
        return config;                                      // ส่ง config ต่อให้ axios ทำงาน
    },
    (error) => Promise.reject(error)                        // ถ้า interceptor พัง ให้โยน error ต่อ
);

// ─────────────────────────────────────────────────────────────────────────────
// Response Interceptor (สำหรับ 'api'):
// - ดักจับ response ที่กลับมา
// - ถ้าเจอ status 401 (Unauthorized) แปลว่า token หมดอายุ/ไม่ถูกต้อง
//   → เคลียร์ token ออกจาก localStorage และ redirect ไปหน้า /login
// ─────────────────────────────────────────────────────────────────────────────
api.interceptors.response.use(
    (response) => response,                                 // กรณีปกติ ส่ง response ต่อ
    (error) => {
        if (error.response && error.response.status === 401) { // ถ้าเจอ 401
            const token = localStorage.getItem('token');
            if (token) {
                console.warn('Token หมดอายุหรือไม่มีสิทธิ์ โปรดเข้าสู่ระบบใหม่'); // แจ้งเตือนใน console
                localStorage.removeItem('token');            // ลบ token ที่หมดอายุทิ้ง
                window.location.href = '/login';             // เด้งผู้ใช้ไปหน้าเข้าสู่ระบบ
            }
        }
        return Promise.reject(error);                        // โยน error ให้ผู้เรียกไปจัดการต่อ
    }
);

// ─────────────────────────────────────────────────────────────────────────────
// Request Interceptor (สำหรับ 'publicApi'):
// - ย้ำอีกชั้นว่า publicApi ต้องไม่แนบ Authorization header ไปโดยเด็ดขาด
// - ถ้าเผลอมี header นี้ติดมา ให้ลบทิ้ง (กันพลาด/กันการตั้งค่าจากที่อื่น)
// ─────────────────────────────────────────────────────────────────────────────
publicApi.interceptors.request.use(
    (config) => {
        // ตรวจว่ามี Authorization โผล่มาไหม (ซึ่งไม่ควรมีใน publicApi)
        if (config.headers['Authorization']) {
            console.warn('publicApi กำลังส่ง Authorization header โดยไม่ตั้งใจ:', config.headers['Authorization']);
            delete config.headers['Authorization'];          // ลบทิ้งเพื่อให้ request นี้เป็น public จริงๆ
        }
        return config;                                       // ส่ง config ต่อ
    },
    (error) => Promise.reject(error)                         // โยน error ต่อถ้า interceptor พัง
);

// ส่งออก instance ทั้งสอง:
// - api: ใช้กับส่วนที่ต้องล็อกอิน/ต้องแนบ Token
// - publicApi: ใช้กับส่วน public (ดูประกาศ/สมัครงาน) ที่ไม่ต้องมี Token
export default api;
export { publicApi }; // <-- Export publicApi ด้วย

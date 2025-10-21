// นำเข้า React และเครื่องมือหลักจาก React DOM
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// นำเข้าไฟล์ CSS และ Bootstrap สำหรับตกแต่งหน้าตา
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";

// Context (ส่วนจัดการข้อมูลกลาง เช่น ระบบล็อกอิน)
import { AuthProvider } from "./context/AuthContext";

// Layout & Components (โครงหน้าเว็บหลัก: ป้องกันหน้าเฉพาะที่ต้องล็อกอินก่อน)
import MainLayout from "./layouts/MainLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Pages หน้าต่าง ๆ ของระบบ HR
import LoginPage from "./pages/LoginPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import EmployeeListPage from "./pages/Employees/EmployeeListPage.jsx";
import EmployeeDetailPage from "./pages/Employees/EmployeeDetailPage.jsx";
import EmployeeEditPage from "./pages/Employees/EmployeeEditPage.jsx";
import EmployeeAddPage from "./pages/Employees/EmployeeAddPage.jsx";
import LeaveRequestListPage from "./pages/Leavework/LeaveRequestListPage.jsx";
import LeaveRequestPage from "./pages/Leavework/LeaveRequestPage.jsx";
import MyLeaveHistoryPage from "./pages/Leavework/MyLeaveHistoryPage.jsx";
import LeaveRequestHistoryPage from "./pages/Leavework/LeaveRequestHistoryPage.jsx";
import SalaryListPage from "./pages/Salary/SalaryListPage.jsx";
import SalaryEditPage from "./pages/Salary/SalaryEditPage.jsx";
import MySalaryPage from "./pages/Salary/MySalaryPage.jsx";
import EvaluationPage from "./pages/Evaluations/EvaluationPage.jsx";
import EvaluationFormPage from "./pages/Evaluations/EvaluationFormPage.jsx";
import EvaluationHistoryPage from "./pages/Evaluations/EvaluationHistoryPage.jsx";
import EvaluationResultPage from "./pages/Evaluations/EvaluationResultPage.jsx";
import PositionListPage from "./pages/Jobpos/PositionListPage.jsx";
import PositionDetailPage from "./pages/Jobpos/PositionDetailPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfilePage from "./pages/Employees/ProfilePage.jsx";
import RegisterUserPage from "./pages/Auth/RegisterUserPage.jsx";

//  หน้าของ Admin
import CompanyApprovalPage from "./pages/Admin/CompanyApprovalPage.jsx";
import CompanyDetailPage from "./pages/Admin/CompanyDetailPage.jsx";
import CompanyListPage from "./pages/Admin/CompanyListPage.jsx";
import CompanyRequestPage from "./pages/Admin/CompanyRequestPage.jsx";

// หน้าสำหรับประกาศงาน Jobs (Public/HR)
import JobPostingListPage from "./pages/JobPostings/JobPostingListPage.jsx";
import JobPostingFormPage from "./pages/JobPostings/JobPostingFormPage.jsx";
import JobPostingDetailPage from "./pages/JobPostings/JobPostingDetailPage.jsx";
import PublicJobPostingListPage from "./pages/Public/PublicJobPostingListPage.jsx";
import PublicJobPostingDetailPage from "./pages/Public/PublicJobPostingDetailPage.jsx";
import PublicJobApplicationPage from "./pages/Public/PublicJobApplicationPage.jsx";
import HrApplicantsPage from "./pages/hr/HrApplicantsPage.jsx";
import HrApplicantDetailPage from "./pages/hr/HrApplicantDetailPage.jsx";

// หน้า Landing Page (หน้าแรกแบบสาธารณะ)
import LandingPage from "./pages/LandingPage.jsx";

// ฟังก์ชันหน้า Error 404 (กรณี URL ไม่ตรงกับหน้าใดในระบบ)
function RouteError() {
  return (
    <div className="container py-5">
      <h2 className="mb-3">404 Not Found</h2>
      <p className="text-muted">หน้านี้ไม่มีอยู่ในระบบ หรือเส้นทางไม่ถูกต้อง</p>
      <a className="btn btn-primary" href="/">
        กลับหน้าแรก
      </a>
    </div>
  );
}

// สร้าง Router (แผนที่เส้นทางของเว็บทั้งหมด)
const router = createBrowserRouter([
  // หน้า Landing (public) ที่ "/"
  { path: "/", element: <LandingPage /> },

  // โซนระบบ HR (ต้องล็อกอิน) ที่ยังคง path เดิมทั้งหมด
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    errorElement: <RouteError />, // ✅ แสดงหน้า Error (404) ถ้าเส้นทางย่อยใด ๆ มีปัญหา
    children: [
      // ✅ เส้นทางย่อยทั้งหมดภายใน MainLayout (ระบบ HR)

      // 🏠 หน้าแรกหลังล็อกอิน (Dashboard หรือหน้าโฮม)
      { path: "home", element: <HomePage /> },

      // 👥 จัดการพนักงาน (Employee Management)
      { path: "employees", element: <EmployeeListPage /> }, // แสดงรายชื่อพนักงานทั้งหมด
      { path: "employees/view/:id", element: <EmployeeDetailPage /> }, // ดูข้อมูลพนักงาน (ใช้ :id เป็นพารามิเตอร์)
      { path: "profile", element: <ProfilePage /> }, // โปรไฟล์ของผู้ใช้ปัจจุบัน
      { path: "employees/edit/:id", element: <EmployeeEditPage /> }, // แก้ไขข้อมูลพนักงาน
      { path: "employees/add", element: <EmployeeAddPage /> }, // เพิ่มพนักงานใหม่

      // 🗓 จัดการการลา (Leave Management)
      { path: "leave-requests", element: <LeaveRequestListPage /> }, // รายการคำขอลาทั้งหมด (สำหรับ HR)
      { path: "leave-request/new", element: <LeaveRequestPage /> }, // แบบฟอร์มส่งคำขอลาใหม่ (ของพนักงาน)
      { path: "my-leave-history", element: <MyLeaveHistoryPage /> }, // ประวัติการลาของฉัน (พนักงานดูเอง)
      { path: "leave-requests/history", element: <LeaveRequestHistoryPage /> }, // ประวัติคำขอลาทั้งหมด (HR ดูรวม)

      // 💰 ระบบเงินเดือน (Salary Management)
      { path: "salaries", element: <SalaryListPage /> }, // รายการเงินเดือนพนักงานทั้งหมด
      { path: "salaries/edit/:empId", element: <SalaryEditPage /> }, // แก้ไขข้อมูลเงินเดือนของพนักงานแต่ละคน
      { path: "my-salary", element: <MySalaryPage /> }, // พนักงานดูสลิปเงินเดือนของตนเอง

      // 📊 การประเมินผล (Evaluation System)
      { path: "evaluations", element: <EvaluationPage /> }, // หน้ารวมแบบประเมินทั้งหมด
      { path: "evaluations/form/:empId", element: <EvaluationFormPage /> }, // แบบฟอร์มประเมินพนักงานรายคน
      { path: "evaluations/history", element: <EvaluationHistoryPage /> }, // ประวัติการประเมินทั้งหมด
      { path: "evaluations/result/:id", element: <EvaluationResultPage /> }, // ดูผลลัพธ์การประเมิน (เฉพาะราย)

      // 💼 ตำแหน่งงาน (Job Positions)
      { path: "positions", element: <PositionListPage /> }, // รายชื่อตำแหน่งงานทั้งหมดในบริษัท
      { path: "positions/view/:id", element: <PositionDetailPage /> }, // ดูรายละเอียดตำแหน่งงาน

      // ⚙️ การตั้งค่า (Settings)
      { path: "settings", element: <SettingsPage /> }, // หน้าการตั้งค่าระบบหรือข้อมูลส่วนตัว

      // 📢 การจัดการประกาศงาน (Job Postings)
      { path: "job-postings", element: <JobPostingListPage /> }, // รายการประกาศงานทั้งหมดของบริษัท
      { path: "job-postings/add", element: <JobPostingFormPage /> }, // เพิ่มประกาศงานใหม่
      { path: "job-postings/edit/:id", element: <JobPostingFormPage /> }, // แก้ไขประกาศงาน (ระบุ id)
      { path: "job-postings/view/:id", element: <JobPostingDetailPage /> }, // ดูรายละเอียดประกาศงาน

      // 👨‍💼 ผู้สมัครงาน (Applicants) - สำหรับ HR
      { path: "hr/applicants", element: <HrApplicantsPage /> }, // รายชื่อผู้สมัครงานทั้งหมด
      {
        path: "hr/applicants/:applicationId",
        element: <HrApplicantDetailPage />,
      }, // ดูรายละเอียดผู้สมัครรายคน

      // 🏢 หน้าสำหรับผู้ดูแลระบบ (Admin Panel)
      { path: "admin/companies", element: <CompanyApprovalPage /> }, // อนุมัติ/จัดการคำขอสมัครบริษัท
      { path: "admin/companies/:id", element: <CompanyDetailPage /> }, // ดูรายละเอียดบริษัท
      { path: "admin/companies/all", element: <CompanyListPage /> }, // รายชื่อบริษัททั้งหมดในระบบ
      { path: "admin/companies/requests", element: <CompanyRequestPage /> }, // รายการคำขอบริษัทที่รออนุมัติ
    ],
  },

  // Public auth & public jobs (ไม่ต้องล็อกอิน)
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterUserPage /> },

  { path: "/public/job-postings", element: <PublicJobPostingListPage /> },
  { path: "/public/job-postings/:id", element: <PublicJobPostingDetailPage /> },
  {
    path: "/public/job-applications/:id",
    element: <PublicJobApplicationPage />,
  },

  // หน้า 404 (กรณีหา path ไม่เจอ)
  { path: "*", element: <RouteError /> },
]);
// เริ่มต้น render แอปทั้งหมดเข้าสู่หน้าเว็บ
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import DashboardLayout from "@/components/layout/DashboardLayout"
import DoctorLayout from "@/components/layout/DoctorLayout"
import PatientLayout from "@/components/layout/PatientLayout"
import LoginPage from "@/pages/auth/LoginPage"
import DashboardPage from "@/pages/dashboard/DashboardPage"
import PatientsPage from "@/pages/patients/PatientsPage"
import DoctorsPage from "@/pages/doctors/DoctorsPage"
import DepartmentsPage from "@/pages/departments/DepartmentsPage"
import AppointmentsPage from "@/pages/appointments/AppointmentsPage"
import PrescriptionsPage from "@/pages/prescriptions/PrescriptionsPage"
import PaymentsPage from "@/pages/payments/PaymentsPage"
import DoctorDashboard from "@/pages/doctors/DoctorDashboard"
import DoctorAppointments from "@/pages/doctors/DoctorAppointments"
import DoctorPrescriptions from "@/pages/doctors/DoctorPrescriptions"
import PatientDashboard from "@/pages/patients/PatientDashboard"
import BookAppointment from "@/pages/patients/BookAppointment"
import PaymentPage from "@/pages/patients/PaymentPage"
import PrescriptionView from "@/pages/prescriptions/PrescriptionView"
import "./index.css"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Admin Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
        </Route>
        
        <Route path="/patients" element={<DashboardLayout />}>
          <Route index element={<PatientsPage />} />
        </Route>
        
        <Route path="/doctors" element={<DashboardLayout />}>
          <Route index element={<DoctorsPage />} />
        </Route>
        
        <Route path="/departments" element={<DashboardLayout />}>
          <Route index element={<DepartmentsPage />} />
        </Route>
        
        <Route path="/appointments" element={<DashboardLayout />}>
          <Route index element={<AppointmentsPage />} />
        </Route>
        
        <Route path="/prescriptions" element={<DashboardLayout />}>
          <Route index element={<PrescriptionsPage />} />
        </Route>
        
        <Route path="/payments" element={<DashboardLayout />}>
          <Route index element={<PaymentsPage />} />
        </Route>
        
        {/* Doctor Routes */}
        <Route path="/doctor-dashboard" element={<DoctorLayout />}>
          <Route index element={<DoctorDashboard />} />
        </Route>
        
        <Route path="/doctor-appointments" element={<DoctorLayout />}>
          <Route index element={<DoctorAppointments />} />
        </Route>
        
        <Route path="/doctor-prescriptions" element={<DoctorLayout />}>
          <Route index element={<DoctorPrescriptions />} />
        </Route>
        
        {/* Patient Routes */}
        <Route path="/patient-dashboard" element={<PatientLayout />}>
          <Route index element={<PatientDashboard />} />
        </Route>
        
        <Route path="/book-appointment" element={<PatientLayout />}>
          <Route index element={<BookAppointment />} />
        </Route>
        
        <Route path="/patient-prescriptions" element={<PatientLayout />}>
          <Route index element={<PrescriptionView />} />
        </Route>
        
        <Route path="/patient-payments" element={<PatientLayout />}>
          <Route index element={<PaymentsPage />} />
        </Route>

        <Route path="/payment" element={<PatientLayout />}>
          <Route index element={<PaymentPage />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  )
}

export default App

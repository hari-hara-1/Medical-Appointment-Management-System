import * as React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import AppointmentTable from "@/components/tables/AppointmentTable"
import AppointmentForm from "@/components/forms/AppointmentForm"
import { getAppointments, createAppointment, updateAppointment, deleteAppointment } from "@/services/appointmentService"
import { getPatients } from "@/services/patientService"
import { getDoctors } from "@/services/doctorService"

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [appointmentsRes, patientsRes, doctorsRes] = await Promise.all([
        getAppointments(),
        getPatients(),
        getDoctors()
      ])
      setAppointments(appointmentsRes.data)
      setPatients(patientsRes.data)
      setDoctors(doctorsRes.data)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddAppointment = () => {
    setEditingAppointment(null)
    setIsDialogOpen(true)
  }

  const handleEditAppointment = (appointment) => {
    setEditingAppointment(appointment)
    setIsDialogOpen(true)
  }

  const handleDeleteAppointment = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await deleteAppointment(id)
        loadData()
      } catch (error) {
        console.error("Error deleting appointment:", error)
      }
    }
  }

  const handleSubmit = async (data) => {
    try {
      const patient = patients.find(p => p.id === parseInt(data.patientId))
      const doctor = doctors.find(d => d.id === parseInt(data.doctorId))
      const appointmentData = {
        ...data,
        patientName: patient?.name,
        doctorName: doctor?.name
      }
      
      if (editingAppointment) {
        await updateAppointment(editingAppointment.id, appointmentData)
      } else {
        await createAppointment(appointmentData)
      }
      setIsDialogOpen(false)
      loadData()
    } catch (error) {
      console.error("Error saving appointment:", error)
    }
  }

  const filteredAppointments = appointments.filter(apt =>
    apt.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    apt.doctorName?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Appointments</h2>
          <p className="text-gray-500">Manage patient appointments.</p>
        </div>
        <Button onClick={handleAddAppointment}>
          <Plus className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <p>Loading appointments...</p>
        </div>
      ) : (
        <AppointmentTable
          data={filteredAppointments}
          onEdit={handleEditAppointment}
          onDelete={handleDeleteAppointment}
        />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingAppointment ? "Edit Appointment" : "Book New Appointment"}
            </DialogTitle>
            <DialogDescription>
              {editingAppointment ? "Update appointment details" : "Fill in the appointment details"}
            </DialogDescription>
          </DialogHeader>
          <AppointmentForm
            appointment={editingAppointment}
            patients={patients}
            doctors={doctors}
            onSubmit={handleSubmit}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default AppointmentsPage

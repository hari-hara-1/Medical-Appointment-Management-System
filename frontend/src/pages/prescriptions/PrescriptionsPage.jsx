import * as React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import PrescriptionForm from "@/components/forms/PrescriptionForm"
import { getAppointments } from "@/services/appointmentService"

// Mock prescription data
const mockPrescriptions = [
  { id: 1, appointmentId: 1, patient: "John Smith", doctor: "Dr. James Anderson", diagnosis: "Common Cold", issueDate: "2024-01-15" },
  { id: 2, appointmentId: 2, patient: "Sarah Johnson", doctor: "Dr. Lisa Martinez", diagnosis: "Hypertension", issueDate: "2024-01-15" },
  { id: 3, appointmentId: 3, patient: "Michael Brown", doctor: "Dr. David Chen", diagnosis: "Knee Pain", issueDate: "2024-01-16" },
  { id: 4, appointmentId: 5, patient: "Robert Wilson", doctor: "Dr. Michael Lee", diagnosis: "Skin Allergy", issueDate: "2024-01-17" },
]

const PrescriptionsPage = () => {
  const [prescriptions, setPrescriptions] = useState([])
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPrescription, setEditingPrescription] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const appointmentsRes = await getAppointments()
      setAppointments(appointmentsRes.data)
      setPrescriptions(mockPrescriptions)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddPrescription = () => {
    setEditingPrescription(null)
    setIsDialogOpen(true)
  }

  const handleEditPrescription = (prescription) => {
    setEditingPrescription(prescription)
    setIsDialogOpen(true)
  }

  const handleDeletePrescription = (id) => {
    if (window.confirm("Are you sure you want to delete this prescription?")) {
      setPrescriptions(prescriptions.filter(p => p.id !== id))
    }
  }

  const handleSubmit = (data) => {
    const appointment = appointments.find(a => a.id === parseInt(data.appointmentId))
    if (editingPrescription) {
      setPrescriptions(prescriptions.map(p => p.id === editingPrescription.id ? { ...p, ...data, patient: appointment?.patientName, doctor: appointment?.doctorName } : p))
    } else {
      setPrescriptions([...prescriptions, { ...data, id: prescriptions.length + 1, patient: appointment?.patientName, doctor: appointment?.doctorName, issueDate: new Date().toISOString().split('T')[0] }])
    }
    setIsDialogOpen(false)
  }

  const filteredPrescriptions = prescriptions.filter(pres =>
    pres.patient?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pres.diagnosis?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Prescriptions</h2>
          <p className="text-gray-500">Manage patient prescriptions.</p>
        </div>
        <Button onClick={handleAddPrescription}>
          <Plus className="mr-2 h-4 w-4" />
          Add Prescription
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search prescriptions..."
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
          <p>Loading prescriptions...</p>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prescription ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Diagnosis</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPrescriptions.map((prescription) => (
                <TableRow key={prescription.id}>
                  <TableCell className="font-medium">{prescription.id}</TableCell>
                  <TableCell>{prescription.patient}</TableCell>
                  <TableCell>{prescription.doctor}</TableCell>
                  <TableCell>{prescription.diagnosis}</TableCell>
                  <TableCell>{prescription.issueDate}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleEditPrescription(prescription)}>
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDeletePrescription(prescription.id)}>
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingPrescription ? "Edit Prescription" : "Add New Prescription"}
            </DialogTitle>
            <DialogDescription>
              {editingPrescription ? "Update prescription details" : "Fill in the prescription details"}
            </DialogDescription>
          </DialogHeader>
          <PrescriptionForm
            prescription={editingPrescription}
            appointments={appointments}
            onSubmit={handleSubmit}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default PrescriptionsPage

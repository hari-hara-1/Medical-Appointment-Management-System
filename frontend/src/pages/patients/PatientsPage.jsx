import * as React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import PatientTable from "@/components/tables/PatientTable"
import PatientForm from "@/components/forms/PatientForm"
import { getPatients, createPatient, updatePatient, deletePatient } from "@/services/patientService"

const PatientsPage = () => {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPatient, setEditingPatient] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    loadPatients()
  }, [])

  const loadPatients = async () => {
    try {
      setLoading(true)
      const response = await getPatients()
      setPatients(response.data)
    } catch (error) {
      console.error("Error loading patients:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddPatient = () => {
    setEditingPatient(null)
    setIsDialogOpen(true)
  }

  const handleEditPatient = (patient) => {
    setEditingPatient(patient)
    setIsDialogOpen(true)
  }

  const handleDeletePatient = async (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      try {
        await deletePatient(id)
        loadPatients()
      } catch (error) {
        console.error("Error deleting patient:", error)
      }
    }
  }

  const handleSubmit = async (data) => {
    try {
      if (editingPatient) {
        await updatePatient(editingPatient.id, data)
      } else {
        await createPatient(data)
      }
      setIsDialogOpen(false)
      loadPatients()
    } catch (error) {
      console.error("Error saving patient:", error)
    }
  }

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Patients</h2>
          <p className="text-gray-500">Manage patient records and information.</p>
        </div>
        <Button onClick={handleAddPatient}>
          <Plus className="mr-2 h-4 w-4" />
          Add Patient
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search patients..."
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
          <p>Loading patients...</p>
        </div>
      ) : (
        <PatientTable
          data={filteredPatients}
          onEdit={handleEditPatient}
          onDelete={handleDeletePatient}
        />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingPatient ? "Edit Patient" : "Add New Patient"}
            </DialogTitle>
            <DialogDescription>
              {editingPatient ? "Update patient information" : "Fill in the patient details"}
            </DialogDescription>
          </DialogHeader>
          <PatientForm
            patient={editingPatient}
            onSubmit={handleSubmit}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default PatientsPage

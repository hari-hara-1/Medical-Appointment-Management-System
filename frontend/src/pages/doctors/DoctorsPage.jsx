import * as React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import DoctorTable from "@/components/tables/DoctorTable"
import DoctorForm from "@/components/forms/DoctorForm"
import { getDoctors, createDoctor, updateDoctor, deleteDoctor } from "@/services/doctorService"

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    loadDoctors()
  }, [])

  const loadDoctors = async () => {
    try {
      setLoading(true)
      const response = await getDoctors()
      setDoctors(response.data)
    } catch (error) {
      console.error("Error loading doctors:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddDoctor = () => {
    setEditingDoctor(null)
    setIsDialogOpen(true)
  }

  const handleEditDoctor = (doctor) => {
    setEditingDoctor(doctor)
    setIsDialogOpen(true)
  }

  const handleDeleteDoctor = async (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await deleteDoctor(id)
        loadDoctors()
      } catch (error) {
        console.error("Error deleting doctor:", error)
      }
    }
  }

  const handleSubmit = async (data) => {
    try {
      if (editingDoctor) {
        await updateDoctor(editingDoctor.id, data)
      } else {
        await createDoctor(data)
      }
      setIsDialogOpen(false)
      loadDoctors()
    } catch (error) {
      console.error("Error saving doctor:", error)
    }
  }

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Doctors</h2>
          <p className="text-gray-500">Manage doctor records and schedules.</p>
        </div>
        <Button onClick={handleAddDoctor}>
          <Plus className="mr-2 h-4 w-4" />
          Add Doctor
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search doctors..."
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
          <p>Loading doctors...</p>
        </div>
      ) : (
        <DoctorTable
          data={filteredDoctors}
          onEdit={handleEditDoctor}
          onDelete={handleDeleteDoctor}
        />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingDoctor ? "Edit Doctor" : "Add New Doctor"}
            </DialogTitle>
            <DialogDescription>
              {editingDoctor ? "Update doctor information" : "Fill in the doctor details"}
            </DialogDescription>
          </DialogHeader>
          <DoctorForm
            doctor={editingDoctor}
            onSubmit={handleSubmit}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DoctorsPage

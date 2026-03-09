import * as React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import DepartmentForm from "@/components/forms/DepartmentForm"

// Mock department data
const mockDepartments = [
  { id: 1, name: "Cardiology", location: "Building A, Floor 2", contact: "+1 234 567 8901" },
  { id: 2, name: "Neurology", location: "Building A, Floor 3", contact: "+1 234 567 8902" },
  { id: 3, name: "Orthopedics", location: "Building B, Floor 1", contact: "+1 234 567 8903" },
  { id: 4, name: "Pediatrics", location: "Building B, Floor 2", contact: "+1 234 567 8904" },
  { id: 5, name: "Dermatology", location: "Building C, Floor 1", contact: "+1 234 567 8905" },
]

const DepartmentsPage = () => {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingDepartment, setEditingDepartment] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDepartments(mockDepartments)
      setLoading(false)
    }, 500)
  }, [])

  const handleAddDepartment = () => {
    setEditingDepartment(null)
    setIsDialogOpen(true)
  }

  const handleEditDepartment = (department) => {
    setEditingDepartment(department)
    setIsDialogOpen(true)
  }

  const handleDeleteDepartment = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      setDepartments(departments.filter(d => d.id !== id))
    }
  }

  const handleSubmit = (data) => {
    if (editingDepartment) {
      setDepartments(departments.map(d => d.id === editingDepartment.id ? { ...d, ...data } : d))
    } else {
      setDepartments([...departments, { ...data, id: departments.length + 1 }])
    }
    setIsDialogOpen(false)
  }

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Departments</h2>
          <p className="text-gray-500">Manage hospital departments.</p>
        </div>
        <Button onClick={handleAddDepartment}>
          <Plus className="mr-2 h-4 w-4" />
          Add Department
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search departments..."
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
          <p>Loading departments...</p>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Contact Number</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDepartments.map((department) => (
                <TableRow key={department.id}>
                  <TableCell className="font-medium">{department.name}</TableCell>
                  <TableCell>{department.location}</TableCell>
                  <TableCell>{department.contact}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleEditDepartment(department)}>
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDeleteDepartment(department.id)}>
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
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingDepartment ? "Edit Department" : "Add New Department"}
            </DialogTitle>
            <DialogDescription>
              {editingDepartment ? "Update department information" : "Fill in the department details"}
            </DialogDescription>
          </DialogHeader>
          <DepartmentForm
            department={editingDepartment}
            onSubmit={handleSubmit}
            onCancel={() => setIsDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DepartmentsPage

import * as React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, User, Activity, ChevronRight, X, Search, FileText } from "lucide-react"
import PageTransition from "@/components/ui/PageTransition"
import { getAppointments } from "@/services/appointmentService"
import { getPatients } from "@/services/patientService"
import { createPrescription } from "@/services/prescriptionService"

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [savingPrescription, setSavingPrescription] = useState(false)
  
  // Prescription form state
  const [diagnosis, setDiagnosis] = useState("")
  const [kco, setKco] = useState("")
  const [medicines, setMedicines] = useState("")
  const [dosage, setDosage] = useState("")
  const [duration, setDuration] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appointmentsRes, patientsRes] = await Promise.all([
          getAppointments(),
          getPatients()
        ])
        setAppointments(appointmentsRes.data)
        setPatients(patientsRes.data)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.symptoms.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || apt.status.toLowerCase() === filterStatus.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const handleAppointmentClick = (appointment) => {
    setSelectedAppointment(appointment)
    setShowPrescriptionForm(false)
  }

  const closePanel = () => {
    setSelectedAppointment(null)
    setShowPrescriptionForm(false)
    resetForm()
  }

  const resetForm = () => {
    setDiagnosis("")
    setKco("")
    setMedicines("")
    setDosage("")
    setDuration("")
    setNotes("")
  }

  const handleGeneratePrescription = () => {
    setShowPrescriptionForm(true)
  }

  const handleSubmitPrescription = async (e) => {
    e.preventDefault()
    setSavingPrescription(true)
    
    try {
      const prescriptionData = {
        appointmentId: selectedAppointment.id,
        patientId: selectedAppointment.patientId,
        patientName: selectedAppointment.patientName,
        doctorId: 1, // Mock doctor ID
        doctorName: "Dr. James Anderson",
        diagnosis,
        kco,
        medicines,
        dosage,
        duration,
        notes
      }
      
      await createPrescription(prescriptionData)
      alert("Prescription generated successfully!")
      closePanel()
    } catch (error) {
      console.error("Error creating prescription:", error)
      alert("Failed to create prescription")
    } finally {
      setSavingPrescription(false)
    }
  }

  const getPatientDetails = (patientId) => {
    return patients.find(p => p.id === patientId)
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <Skeleton className="h-96" />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Appointments</h2>
            <p className="text-gray-500">Manage and view patient appointments</p>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by patient name or symptoms..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <div className="grid gap-4">
          {filteredAppointments.map((appointment, index) => (
            <motion.div
              key={appointment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card 
                className={`cursor-pointer transition-all hover:shadow-md ${selectedAppointment?.id === appointment.id ? 'ring-2 ring-blue-500' : ''}`}
                onClick={() => handleAppointmentClick(appointment)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {appointment.patientName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{appointment.patientName}</p>
                        <p className="text-sm text-gray-500">{appointment.symptoms}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden md:block">
                        <p className="text-sm font-medium flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {appointment.date}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {appointment.time}
                        </p>
                      </div>
                      <Badge variant={appointment.status === 'Completed' ? 'default' : appointment.status === 'Cancelled' ? 'destructive' : 'secondary'}>
                        {appointment.status}
                      </Badge>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Appointment Detail Panel */}
        <AnimatePresence>
          {selectedAppointment && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex justify-end"
              onClick={closePanel}
            >
              <motion.div
                initial={{ x: 400 }}
                animate={{ x: 0 }}
                exit={{ x: 400 }}
                transition={{ type: "spring", damping: 25 }}
                className="w-full max-w-lg bg-white h-full shadow-xl overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold">Appointment Details</h3>
                    <Button variant="ghost" size="icon" onClick={closePanel}>
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  {!showPrescriptionForm ? (
                    <>
                      {/* Patient Information */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-4 pb-4 border-b">
                          <Avatar className="h-16 w-16">
                            <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                              {selectedAppointment.patientName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="text-lg font-semibold">{selectedAppointment.patientName}</h4>
                            <p className="text-sm text-gray-500">Patient</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Appointment Date</p>
                            <p className="font-medium flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {selectedAppointment.date}
                            </p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Appointment Time</p>
                            <p className="font-medium flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {selectedAppointment.time}
                            </p>
                          </div>
                        </div>

                        {/* Patient Details from Patients data */}
                        {getPatientDetails(selectedAppointment.patientId) && (
                          <>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-xs text-gray-500 mb-1">Age / Gender</p>
                              <p className="font-medium">
                                {(() => {
                                  const patient = getPatientDetails(selectedAppointment.patientId)
                                  const dob = new Date(patient.dob)
                                  const age = new Date().getFullYear() - dob.getFullYear()
                                  return `${age} years / ${patient.gender}`
                                })()}
                              </p>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-xs text-gray-500 mb-1">Blood Group</p>
                              <p className="font-medium">
                                {getPatientDetails(selectedAppointment.patientId)?.bloodGroup || 'N/A'}
                              </p>
                            </div>
                          </>
                        )}

                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Symptoms</p>
                          <p className="font-medium">{selectedAppointment.symptoms}</p>
                        </div>

                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Doctor</p>
                          <p className="font-medium">{selectedAppointment.doctorName}</p>
                        </div>

                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Status</p>
                          <Badge variant={selectedAppointment.status === 'Completed' ? 'default' : selectedAppointment.status === 'Cancelled' ? 'destructive' : 'secondary'}>
                            {selectedAppointment.status}
                          </Badge>
                        </div>

                        <div className="pt-4 border-t">
                          <Button 
                            className="w-full" 
                            onClick={handleGeneratePrescription}
                            disabled={selectedAppointment.status === 'Completed'}
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Generate Prescription
                          </Button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Prescription Form */}
                      <div className="mb-4">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setShowPrescriptionForm(false)}
                        >
                          ← Back to Details
                        </Button>
                      </div>
                      <form onSubmit={handleSubmitPrescription} className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-4 flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Generate Prescription
                          </h4>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="diagnosis" className="text-sm font-medium">Diagnosis *</label>
                          <Textarea
                            id="diagnosis"
                            placeholder="Enter diagnosis"
                            value={diagnosis}
                            onChange={(e) => setDiagnosis(e.target.value)}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="kco" className="text-sm font-medium">KCO (Known Case Of)</label>
                          <Textarea
                            id="kco"
                            placeholder="Previous medical history"
                            value={kco}
                            onChange={(e) => setKco(e.target.value)}
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="medicines" className="text-sm font-medium">Medicines *</label>
                          <Textarea
                            id="medicines"
                            placeholder="List all medicines"
                            value={medicines}
                            onChange={(e) => setMedicines(e.target.value)}
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label htmlFor="dosage" className="text-sm font-medium">Dosage *</label>
                            <Input
                              id="dosage"
                              placeholder="e.g., 1 tablet thrice daily"
                              value={dosage}
                              onChange={(e) => setDosage(e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="duration" className="text-sm font-medium">Duration *</label>
                            <Input
                              id="duration"
                              placeholder="e.g., 7 days"
                              value={duration}
                              onChange={(e) => setDuration(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="notes" className="text-sm font-medium">Additional Notes</label>
                          <Textarea
                            id="notes"
                            placeholder="Any additional instructions"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                          />
                        </div>

                        <div className="pt-4">
                          <Button 
                            type="submit" 
                            className="w-full" 
                            disabled={savingPrescription}
                          >
                            {savingPrescription ? "Saving..." : "Generate Prescription"}
                          </Button>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}

export default DoctorAppointments


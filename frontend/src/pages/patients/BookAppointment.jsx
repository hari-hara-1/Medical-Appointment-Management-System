import * as React from "react"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Calendar, Clock, User, Stethoscope, Building2, ArrowRight, Check } from "lucide-react"
import PageTransition from "@/components/ui/PageTransition"
import { getDoctors } from "@/services/doctorService"
import { createAppointment } from "@/services/appointmentService"

// Mock departments
const departments = [
  { id: 1, name: "Cardiology" },
  { id: 2, name: "Neurology" },
  { id: 3, name: "Orthopedics" },
  { id: 4, name: "Pediatrics" },
  { id: 5, name: "Dermatology" },
  { id: 6, name: "General Medicine" },
]

// Generate time slots
const generateTimeSlots = () => {
  const slots = []
  for (let hour = 9; hour <= 17; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`)
    if (hour < 17) {
      slots.push(`${hour.toString().padStart(2, '0')}:30`)
    }
  }
  return slots
}

const timeSlots = generateTimeSlots()

// Get minimum date (today)
const getMinDate = () => {
  const today = new Date()
  return today.toISOString().split('T')[0]
}

// Get maximum date (30 days from now)
const getMaxDate = () => {
  const date = new Date()
  date.setDate(date.getDate() + 30)
  return date.toISOString().split('T')[0]
}

const BookAppointment = () => {
  const navigate = useNavigate()
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  
  // Form state
  const [department, setDepartment] = useState("")
  const [doctor, setDoctor] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [symptoms, setSymptoms] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const doctorsRes = await getDoctors()
        setDoctors(doctorsRes.data)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredDoctors = department 
    ? doctors.filter(d => d.specialization === department)
    : doctors

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return department !== ""
      case 2:
        return doctor !== ""
      case 3:
        return date !== "" && time !== ""
      case 4:
        return symptoms.length >= 5
      default:
        return false
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      const selectedDoctor = doctors.find(d => d.id === parseInt(doctor))
      
      const appointmentData = {
        patientId: 1, // Mock patient ID
        patientName: "John Smith", // Mock patient name
        doctorId: parseInt(doctor),
        doctorName: selectedDoctor?.name || "",
        date,
        time,
        symptoms,
        status: "Scheduled"
      }
      
      const result = await createAppointment(appointmentData)
      
      // Navigate to payment page with appointment details
      navigate('/payment', { 
        state: { 
          appointmentId: result.data.id,
          appointment: appointmentData
        } 
      })
    } catch (error) {
      console.error("Error creating appointment:", error)
      alert("Failed to create appointment")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-96" />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Book Appointment</h2>
          <p className="text-gray-500">Schedule a new appointment with our specialists</p>
        </div>

        {/* Progress Steps */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              {[
                { step: 1, label: "Department" },
                { step: 2, label: "Doctor" },
                { step: 3, label: "Date & Time" },
                { step: 4, label: "Symptoms" }
              ].map((item, index) => (
                <React.Fragment key={item.step}>
                  <div className="flex flex-col items-center">
                    <motion.div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        currentStep > item.step 
                          ? "bg-green-500 text-white" 
                          : currentStep === item.step 
                            ? "bg-blue-600 text-white" 
                            : "bg-gray-200 text-gray-500"
                      }`}
                      whileHover={{ scale: 1.1 }}
                      animate={{
                        backgroundColor: currentStep > item.step 
                          ? "#22c55e" 
                          : currentStep === item.step 
                            ? "#2563eb" 
                            : "#e5e7eb"
                      }}
                    >
                      {currentStep > item.step ? <Check className="h-5 w-5" /> : item.step}
                    </motion.div>
                    <span className={`text-xs mt-2 ${currentStep >= item.step ? "text-gray-900" : "text-gray-500"}`}>
                      {item.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <div className={`flex-1 h-1 mx-2 ${currentStep > item.step ? "bg-green-500" : "bg-gray-200"}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Form Steps */}
        <Card>
          <CardHeader>
            <CardTitle>
              {currentStep === 1 && "Select Department"}
              {currentStep === 2 && "Select Doctor"}
              {currentStep === 3 && "Select Date & Time"}
              {currentStep === 4 && "Describe Your Symptoms"}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Choose the department for your appointment"}
              {currentStep === 2 && "Select a doctor from the department"}
              {currentStep === 3 && "Pick a convenient date and time"}
              {currentStep === 4 && "Tell us about your symptoms"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              {/* Step 1: Department */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="grid gap-3 md:grid-cols-2">
                    {departments.map((dept) => (
                      <motion.div
                        key={dept.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                          department === dept.id.toString()
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setDepartment(dept.name)}
                      >
                        <div className="flex items-center gap-3">
                          <Building2 className="h-5 w-5 text-gray-500" />
                          <span className="font-medium">{dept.name}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Doctor */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <Select value={doctor} onValueChange={setDoctor}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredDoctors.map((doc) => (
                        <SelectItem key={doc.id} value={doc.id.toString()}>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{doc.name}</span>
                            <span className="text-gray-400 text-sm">- {doc.specialization}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {doctor && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-gray-50 rounded-lg"
                    >
                      {(() => {
                        const selectedDoc = doctors.find(d => d.id === parseInt(doctor))
                        return selectedDoc ? (
                          <div className="space-y-2">
                            <p className="font-semibold">{selectedDoc.name}</p>
                            <p className="text-sm text-gray-600">{selectedDoc.specialization}</p>
                            <p className="text-sm text-gray-600">Qualification: {selectedDoc.qualification}</p>
                            <p className="text-sm text-gray-600">Experience: {selectedDoc.experience} years</p>
                          </div>
                        ) : null
                      })()}
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Step 3: Date & Time */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Select Date</label>
                    <Input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={getMinDate()}
                      max={getMaxDate()}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Select Time</label>
                    <div className="grid grid-cols-4 gap-2">
                      {timeSlots.map((slot) => (
                        <motion.div
                          key={slot}
                          whileTap={{ scale: 0.95 }}
                          className={`p-2 text-center rounded-lg border cursor-pointer text-sm ${
                            time === slot
                              ? "border-blue-500 bg-blue-50 text-blue-600"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                          onClick={() => setTime(slot)}
                        >
                          {slot}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {date && time && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-blue-50 rounded-lg"
                    >
                      <div className="flex items-center gap-2 text-blue-600">
                        <Calendar className="h-5 w-5" />
                        <span className="font-medium">
                          {new Date(date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })} at {time}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Step 4: Symptoms */}
              {currentStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Describe your symptoms *</label>
                    <Textarea
                      placeholder="Please describe your symptoms in detail..."
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      rows={5}
                    />
                    <p className="text-xs text-gray-500">
                      Minimum 5 characters. Please provide as much detail as possible.
                    </p>
                  </div>

                  {/* Appointment Summary */}
                  {symptoms.length >= 5 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-gray-50 rounded-lg space-y-3"
                    >
                      <h4 className="font-semibold">Appointment Summary</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-gray-400" />
                          <span>{department}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Stethoscope className="h-4 w-4 text-gray-400" />
                          <span>{doctors.find(d => d.id === parseInt(doctor))?.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span>{date && new Date(date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{time}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-6 pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                >
                  Back
                </Button>
                
                {currentStep < 4 ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    disabled={!canProceed()}
                  >
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={!canProceed() || submitting}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {submitting ? "Processing..." : "Proceed to Payment"}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}

export default BookAppointment


import * as React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { FileText, Calendar, User, Activity, Download, Printer, Pill, Clock, ChevronRight } from "lucide-react"
import PageTransition from "@/components/ui/PageTransition"
import { getPrescriptions } from "@/services/prescriptionService"
import { jsPDF } from "jspdf"

const PrescriptionView = () => {
  const [prescriptions, setPrescriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPrescription, setSelectedPrescription] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getPrescriptions()
        setPrescriptions(res.data)
        if (res.data.length > 0) {
          setSelectedPrescription(res.data[0])
        }
      } catch (error) {
        console.error("Error fetching prescriptions:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleDownloadPDF = (prescription) => {
    const doc = new jsPDF()
    
    // Header
    doc.setFontSize(20)
    doc.text("Medical Prescription", 105, 20, { align: "center" })
    
    doc.setFontSize(12)
    doc.text("=".repeat(40), 20, 30)
    
    // Details
    doc.setFontSize(11)
    doc.text(`Date: ${prescription.date}`, 20, 45)
    doc.text(`Patient: ${prescription.patientName}`, 20, 55)
    doc.text(`Doctor: ${prescription.doctorName}`, 20, 65)
    
    doc.text("-".repeat(40), 20, 75)
    
    // Diagnosis
    doc.setFontSize(14)
    doc.text("Diagnosis", 20, 90)
    doc.setFontSize(11)
    doc.text(prescription.diagnosis, 20, 100)
    
    if (prescription.kco) {
      doc.setFontSize(12)
      doc.text("Known Case Of:", 20, 115)
      doc.setFontSize(11)
      doc.text(prescription.kco, 20, 125)
    }
    
    // Medicines
    doc.setFontSize(14)
    doc.text("Medicines", 20, 145)
    doc.setFontSize(11)
    doc.text(prescription.medicines, 20, 155)
    
    doc.text(`Dosage: ${prescription.dosage}`, 20, 170)
    doc.text(`Duration: ${prescription.duration}`, 20, 180)
    
    if (prescription.notes) {
      doc.text("Additional Notes:", 20, 195)
      doc.text(prescription.notes, 20, 205)
    }
    
    // Footer
    doc.setFontSize(10)
    doc.text("=".repeat(40), 20, 230)
    doc.text("This is a computer-generated prescription.", 105, 240, { align: "center" })
    
    doc.save(`prescription_${prescription.id}_${prescription.date}.pdf`)
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-96" />
          <Skeleton className="h-96 lg:col-span-2" />
        </div>
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">My Prescriptions</h2>
            <p className="text-gray-500">View and download your prescriptions</p>
          </div>
        </div>

        {prescriptions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No prescriptions found</p>
              <p className="text-sm text-gray-400">Your prescriptions will appear here after your appointments</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Prescription List */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-3"
            >
              {prescriptions.map((prescription, index) => (
                <motion.div
                  key={prescription.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card 
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedPrescription?.id === prescription.id 
                        ? 'ring-2 ring-blue-500' 
                        : ''
                    }`}
                    onClick={() => setSelectedPrescription(prescription)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <FileText className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{prescription.diagnosis}</p>
                            <p className="text-xs text-gray-500">{prescription.date}</p>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Prescription Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              {selectedPrescription && (
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">Prescription Details</CardTitle>
                        <CardDescription>
                          Prescription #{selectedPrescription.id}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDownloadPDF(selectedPrescription)}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => window.print()}
                        >
                          <Printer className="h-4 w-4 mr-2" />
                          Print
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Header Info */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Patient</p>
                          <p className="font-medium">{selectedPrescription.patientName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Doctor</p>
                          <p className="font-medium">{selectedPrescription.doctorName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Date</p>
                          <p className="font-medium">{selectedPrescription.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-xs text-gray-500">Appointment ID</p>
                          <p className="font-medium">#{selectedPrescription.appointmentId}</p>
                        </div>
                      </div>
                    </div>

                    {/* Diagnosis */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Activity className="h-4 w-4 text-blue-600" />
                        Diagnosis
                      </h4>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-blue-900">{selectedPrescription.diagnosis}</p>
                      </div>
                    </div>

                    {/* KCO */}
                    {selectedPrescription.kco && (
                      <div>
                        <h4 className="font-semibold mb-2">Known Case Of (KCO)</h4>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-gray-700">{selectedPrescription.kco}</p>
                        </div>
                      </div>
                    )}

                    {/* Medicines */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Pill className="h-4 w-4 text-green-600" />
                        Medicines
                      </h4>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-green-900 whitespace-pre-line">{selectedPrescription.medicines}</p>
                      </div>
                    </div>

                    {/* Dosage & Duration */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <Clock className="h-4 w-4 text-orange-600" />
                          Dosage
                        </h4>
                        <div className="p-3 bg-orange-50 rounded-lg">
                          <p className="text-orange-900">{selectedPrescription.dosage}</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-purple-600" />
                          Duration
                        </h4>
                        <div className="p-3 bg-purple-50 rounded-lg">
                          <p className="text-purple-900">{selectedPrescription.duration}</p>
                        </div>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    {selectedPrescription.notes && (
                      <div>
                        <h4 className="font-semibold mb-2">Additional Notes</h4>
                        <div className="p-3 bg-yellow-50 rounded-lg">
                          <p className="text-yellow-900">{selectedPrescription.notes}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </PageTransition>
  )
}

export default PrescriptionView


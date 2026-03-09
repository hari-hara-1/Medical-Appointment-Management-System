import * as React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Input } from "@/components/ui/input"
import { 
  FileText, 
  Search, 
  Calendar, 
  User, 
  Activity, 
  Pill, 
  Clock,
  ChevronRight,
  Download,
  Printer
} from "lucide-react"
import PageTransition from "@/components/ui/PageTransition"
import { getPrescriptions } from "@/services/prescriptionService"
import { jsPDF } from "jspdf"

const DoctorPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPrescription, setSelectedPrescription] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getPrescriptions()
        setPrescriptions(res.data)
      } catch (error) {
        console.error("Error fetching prescriptions:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredPrescriptions = prescriptions.filter(pres => 
    pres.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pres.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDownloadPDF = (prescription) => {
    const doc = new jsPDF()
    
    // Header
    doc.setFontSize(20)
    doc.text("Medical Prescription", 105, 20, { align: "center" })
    
    doc.setFontSize(12)
    doc.text("=" .repeat(40), 20, 30)
    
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
      <PageTransition>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-48" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-48" />
            ))}
          </div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Prescriptions</h2>
            <p className="text-gray-500">View and manage all prescriptions</p>
          </div>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by patient name or diagnosis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </CardContent>
        </Card>

        {/* Prescriptions Grid */}
        {filteredPrescriptions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No prescriptions found</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredPrescriptions.map((prescription, index) => (
              <motion.div
                key={prescription.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{prescription.diagnosis}</CardTitle>
                          <CardDescription className="text-sm">
                            {prescription.date}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="ml-2">
                        #{prescription.id}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{prescription.patientName}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Activity className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 truncate">{prescription.diagnosis}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Pill className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 truncate">{prescription.medicines}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{prescription.duration}</span>
                      </div>
                      <div className="flex gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => handleDownloadPDF(prescription)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => window.print()}
                        >
                          <Printer className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => setSelectedPrescription(prescription)}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Floating Prescription Detail Panel */}
        {selectedPrescription && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 z-50 flex justify-end"
            onClick={() => setSelectedPrescription(null)}
          >
            <motion.div
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="w-full max-w-lg bg-white h-full shadow-xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold">Prescription Details</h3>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedPrescription(null)}>
                    ×
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-500">Patient</p>
                      <p className="font-medium">{selectedPrescription.patientName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="font-medium">{selectedPrescription.date}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Doctor</p>
                      <p className="font-medium">{selectedPrescription.doctorName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Appointment ID</p>
                      <p className="font-medium">#{selectedPrescription.appointmentId}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Diagnosis</p>
                    <p className="font-medium text-blue-900">{selectedPrescription.diagnosis}</p>
                  </div>

                  {selectedPrescription.kco && (
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Known Case Of</p>
                      <p className="font-medium">{selectedPrescription.kco}</p>
                    </div>
                  )}

                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Medicines</p>
                    <p className="font-medium text-green-900">{selectedPrescription.medicines}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Dosage</p>
                      <p className="font-medium">{selectedPrescription.dosage}</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Duration</p>
                      <p className="font-medium">{selectedPrescription.duration}</p>
                    </div>
                  </div>

                  {selectedPrescription.notes && (
                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Additional Notes</p>
                      <p className="font-medium">{selectedPrescription.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-4">
                    <Button 
                      className="flex-1" 
                      onClick={() => handleDownloadPDF(selectedPrescription)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => window.print()}
                    >
                      <Printer className="h-4 w-4 mr-2" />
                      Print
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </PageTransition>
  )
}

export default DoctorPrescriptions


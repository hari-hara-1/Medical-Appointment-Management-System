import * as React from "react"
import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Calendar, Clock, CreditCard, Check, Building2, DollarSign, Smartphone, Banknote } from "lucide-react"
import PageTransition from "@/components/ui/PageTransition"
import { createPayment } from "@/services/paymentService"

// Mock appointment fee
const APPOINTMENT_FEE = 150

const paymentMethods = [
  { id: "card", label: "Card", icon: CreditCard, description: "Pay with debit/credit card" },
  { id: "upi", label: "UPI", icon: Smartphone, description: "Pay using UPI app" },
  { id: "cash", label: "Cash", icon: Banknote, description: "Pay at hospital counter" },
]

const PaymentPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState("")
  const [paymentComplete, setPaymentComplete] = useState(false)
  
  // Card details (for demo)
  const [cardNumber, setCardNumber] = useState("")
  const [expiry, setExpiry] = useState("")
  const [cvv, setCvv] = useState("")

  const appointment = location.state?.appointment || {}
  const appointmentId = location.state?.appointmentId

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const handlePayment = async (e) => {
    e.preventDefault()
    setProcessing(true)
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Create payment record
      const paymentData = {
        appointmentId: appointmentId || 1,
        appointment: `${appointment.patientName || 'Patient'} - ${appointment.doctorName || 'Doctor'}`,
        amount: APPOINTMENT_FEE,
        mode: selectedMethod,
        status: "Paid",
        date: new Date().toISOString().split('T')[0]
      }
      
      await createPayment(paymentData)
      setPaymentComplete(true)
      
      // Redirect to patient dashboard after delay
      setTimeout(() => {
        navigate('/patient-dashboard')
      }, 2000)
    } catch (error) {
      console.error("Payment error:", error)
      alert("Payment failed. Please try again.")
    } finally {
      setProcessing(false)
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

  // If no appointment data, show message
  if (!appointment.date && !appointmentId) {
    return (
      <PageTransition>
        <div className="max-w-md mx-auto text-center space-y-4">
          <h2 className="text-2xl font-bold">No Appointment Found</h2>
          <p className="text-gray-500">Please book an appointment first.</p>
          <Button onClick={() => navigate('/book-appointment')}>
            Book Appointment
          </Button>
        </div>
      </PageTransition>
    )
  }

  // Payment Success
  if (paymentComplete) {
    return (
      <PageTransition>
        <div className="max-w-md mx-auto text-center space-y-6 py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto"
          >
            <Check className="h-10 w-10 text-green-600" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold">Payment Successful!</h2>
            <p className="text-gray-500 mt-2">Your appointment has been confirmed.</p>
            <p className="text-sm text-gray-400 mt-4">Redirecting to dashboard...</p>
          </motion.div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Payment</h2>
          <p className="text-gray-500">Complete your payment to confirm the appointment</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Appointment Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Appointment Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg space-y-3">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{appointment.doctorName || 'Dr. James Anderson'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {appointment.date ? new Date(appointment.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      }) : 'Not specified'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{appointment.time || 'Not specified'}</span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Consultation Fee</span>
                    <span className="font-semibold">${APPOINTMENT_FEE}.00</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-600">Service Tax</span>
                    <span className="font-semibold">$0.00</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <span className="font-semibold">Total Amount</span>
                    <span className="text-xl font-bold text-green-600">${APPOINTMENT_FEE}.00</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payment Methods */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Payment Method
                </CardTitle>
                <CardDescription>
                  Select your preferred payment method
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePayment} className="space-y-4">
                  {/* Payment Method Selection */}
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <motion.div
                        key={method.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                          selectedMethod === method.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setSelectedMethod(method.id)}
                      >
                        <div className="flex items-center gap-3">
                          <method.icon className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="font-medium">{method.label}</p>
                            <p className="text-xs text-gray-500">{method.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Card Details (shown when card is selected) */}
                  {selectedMethod === "card" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="space-y-3 p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Card Number</label>
                        <Input
                          placeholder="1234 5678 9012 3456"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          maxLength={19}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Expiry</label>
                          <Input
                            placeholder="MM/YY"
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            maxLength={5}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">CVV</label>
                          <Input
                            placeholder="123"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            maxLength={3}
                            type="password"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">
                        Demo: Use any values, payment will be simulated
                      </p>
                    </motion.div>
                  )}

                  {/* UPI Details */}
                  {selectedMethod === "upi" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="space-y-3 p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="space-y-2">
                        <label className="text-sm font-medium">UPI ID</label>
                        <Input
                          placeholder="yourname@upi"
                          value={""}
                        />
                      </div>
                      <p className="text-xs text-gray-500">
                        Demo: Payment will be simulated
                      </p>
                    </motion.div>
                  )}

                  {/* Cash */}
                  {selectedMethod === "cash" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-4 bg-yellow-50 rounded-lg"
                    >
                      <p className="text-sm text-yellow-800">
                        Please pay ${APPOINTMENT_FEE} at the hospital counter when you arrive for your appointment.
                      </p>
                    </motion.div>
                  )}

                  {/* Pay Button */}
                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={!selectedMethod || processing}
                  >
                    {processing ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-5 w-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <CreditCard className="h-4 w-4 mr-2" />
                        Pay ${APPOINTMENT_FEE}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}

export default PaymentPage


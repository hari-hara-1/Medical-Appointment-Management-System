import * as React from "react"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, User, FileText, CreditCard, ArrowRight, Plus } from "lucide-react"
import PageTransition from "@/components/ui/PageTransition"
import { getAppointments } from "@/services/appointmentService"
import { getPrescriptions } from "@/services/prescriptionService"
import { getPayments } from "@/services/paymentService"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const PatientDashboard = () => {
  const navigate = useNavigate()
  const [appointments, setAppointments] = useState([])
  const [prescriptions, setPrescriptions] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appointmentsRes, prescriptionsRes, paymentsRes] = await Promise.all([
          getAppointments(),
          getPrescriptions(),
          getPayments()
        ])
        setAppointments(appointmentsRes.data)
        setPrescriptions(prescriptionsRes.data)
        setPayments(paymentsRes.data)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const today = new Date().toISOString().split('T')[0]
  const upcomingAppointments = appointments.filter(apt => apt.date >= today && apt.status === 'Scheduled')
  const pastAppointments = appointments.filter(apt => apt.date < today || apt.status === 'Completed')
  const patientPrescriptions = prescriptions.slice(0, 3)
  const patientPayments = payments.slice(0, 3)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <PageTransition>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Patient Dashboard</h2>
            <p className="text-gray-500">Welcome back! Here's your health summary.</p>
          </div>
          <Button onClick={() => navigate('/book-appointment')} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Book Appointment
          </Button>
        </motion.div>

        {/* Stats Cards */}
        <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
              <p className="text-xs text-gray-500">Scheduled</p>
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Past Appointments</CardTitle>
              <Clock className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pastAppointments.length}</div>
              <p className="text-xs text-gray-500">Completed</p>
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Prescriptions</CardTitle>
              <FileText className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{prescriptions.length}</div>
              <p className="text-xs text-gray-500">Total</p>
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Payments</CardTitle>
              <CreditCard className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${payments.reduce((sum, p) => sum + (p.status === 'Paid' ? p.amount : 0), 0).toFixed(0)}
              </div>
              <p className="text-xs text-gray-500">Paid</p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Upcoming Appointments */}
          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Upcoming Appointments
                  </CardTitle>
                  <CardDescription>
                    Your scheduled appointments
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate('/book-appointment')}>
                  Book New
                </Button>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No upcoming appointments
                  </div>
                ) : (
                  <div className="space-y-3">
                    {upcomingAppointments.slice(0, 3).map((appointment, index) => (
                      <motion.div
                        key={appointment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-lg border bg-white"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-blue-100 text-blue-600 text-sm">
                              {appointment.doctorName.split(' ').slice(1).map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{appointment.doctorName}</p>
                            <p className="text-xs text-gray-500">{appointment.date} at {appointment.time}</p>
                          </div>
                        </div>
                        <Badge variant="secondary">Confirmed</Badge>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Past Appointments */}
          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Past Appointments
                </CardTitle>
                <CardDescription>
                  Your appointment history
                </CardDescription>
              </CardHeader>
              <CardContent>
                {pastAppointments.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No past appointments
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pastAppointments.slice(0, 3).map((appointment, index) => (
                      <motion.div
                        key={appointment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-lg border bg-white"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-gray-100 text-gray-600 text-sm">
                              {appointment.doctorName.split(' ').slice(1).map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{appointment.doctorName}</p>
                            <p className="text-xs text-gray-500">{appointment.date}</p>
                          </div>
                        </div>
                        <Badge variant="outline">{appointment.status}</Badge>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Prescriptions */}
          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Recent Prescriptions
                  </CardTitle>
                  <CardDescription>
                    Your latest prescriptions
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate('/prescriptions')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                {patientPrescriptions.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No prescriptions yet
                  </div>
                ) : (
                  <div className="space-y-3">
                    {patientPrescriptions.map((prescription, index) => (
                      <motion.div
                        key={prescription.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 rounded-lg border bg-white"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-sm">{prescription.doctorName}</p>
                          <p className="text-xs text-gray-500">{prescription.date}</p>
                        </div>
                        <p className="text-sm text-gray-600">{prescription.diagnosis}</p>
                        <p className="text-xs text-gray-500 mt-1">{prescription.medicines}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Payments */}
          <motion.div variants={itemVariants}>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Recent Payments
                  </CardTitle>
                  <CardDescription>
                    Your payment history
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate('/payments')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                {patientPayments.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No payments yet
                  </div>
                ) : (
                  <div className="space-y-3">
                    {patientPayments.map((payment, index) => (
                      <motion.div
                        key={payment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-lg border bg-white"
                      >
                        <div>
                          <p className="font-medium text-sm">{payment.appointment}</p>
                          <p className="text-xs text-gray-500">{payment.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${payment.amount.toFixed(2)}</p>
                          <Badge variant={payment.status === 'Paid' ? 'default' : 'secondary'}>
                            {payment.status}
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common tasks and shortcuts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  variant="outline"
                  className="h-20 flex flex-col gap-2 hover:bg-blue-50"
                  onClick={() => navigate('/book-appointment')}
                >
                  <Calendar className="h-6 w-6" />
                  <span className="text-sm">Book Appointment</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex flex-col gap-2 hover:bg-green-50"
                  onClick={() => navigate('/prescriptions')}
                >
                  <FileText className="h-6 w-6" />
                  <span className="text-sm">View Prescriptions</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex flex-col gap-2 hover:bg-purple-50"
                  onClick={() => navigate('/payments')}
                >
                  <CreditCard className="h-6 w-6" />
                  <span className="text-sm">Payments</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex flex-col gap-2 hover:bg-orange-50"
                >
                  <User className="h-6 w-6" />
                  <span className="text-sm">My Profile</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </PageTransition>
  )
}

export default PatientDashboard


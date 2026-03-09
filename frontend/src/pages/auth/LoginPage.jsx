import * as React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Hospital, Shield, Stethoscope, User, UserPlus } from "lucide-react"

const ROLES = {
  ADMIN: "admin",
  DOCTOR: "doctor",
  PATIENT: "patient"
}

const roleConfig = {
  [ROLES.ADMIN]: {
    label: "Admin",
    icon: Shield,
    redirect: "/dashboard",
    description: "Manage hospital operations"
  },
  [ROLES.DOCTOR]: {
    label: "Doctor",
    icon: Stethoscope,
    redirect: "/doctor-dashboard",
    description: "Manage appointments & prescriptions"
  },
  [ROLES.PATIENT]: {
    label: "Patient",
    icon: User,
    redirect: "/patient-dashboard",
    description: "Book appointments & view prescriptions"
  }
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.3, ease: "easeIn" }
  }
}

const LoginPage = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState(ROLES.ADMIN)
  const [showSignup, setShowSignup] = useState(false)
  
  // Signup form state
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    address: ""
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Store user role in localStorage
    localStorage.setItem("userRole", selectedRole)
    localStorage.setItem("userEmail", email)
    
    // Simulate login
    setTimeout(() => {
      setLoading(false)
      navigate(roleConfig[selectedRole].redirect)
    }, 1000)
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate signup
    setTimeout(() => {
      setLoading(false)
      setShowSignup(false)
      // Auto login as patient after signup
      localStorage.setItem("userRole", "patient")
      localStorage.setItem("userEmail", signupData.email)
      navigate("/patient-dashboard")
    }, 1000)
  }

  const handleRoleChange = (role) => {
    setSelectedRole(role)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4">
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        className="w-full max-w-md"
      >
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div 
              className="p-3 bg-blue-600 rounded-xl shadow-lg"
              whileHover={{ scale: 1.05, rotate: 3 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Hospital className="h-10 w-10 text-white" />
            </motion.div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Medical Appointment System</h1>
          <p className="text-gray-500 mt-2">Choose your role and sign in</p>
        </motion.div>

        {/* Login Card */}
        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center font-semibold">Sign In</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Role Switcher */}
            <motion.div 
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Tabs 
                value={selectedRole} 
                onValueChange={handleRoleChange}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-gray-100 rounded-lg">
                  {Object.values(ROLES).map((role) => {
                    const config = roleConfig[role]
                    const Icon = config.icon
                    return (
                      <TabsTrigger
                        key={role}
                        value={role}
                        className="flex flex-col items-center py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-md transition-all"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex flex-col items-center gap-1"
                        >
                          <Icon className="h-4 w-4" />
                          <span className="text-xs font-medium">{config.label}</span>
                        </motion.div>
                      </TabsTrigger>
                    )
                  })}
                </TabsList>
              </Tabs>
              <p className="text-center text-sm text-gray-500 mt-3">
                {roleConfig[selectedRole].description}
              </p>
            </motion.div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input
                  id="email"
                  type="email"
                  placeholder={`${selectedRole}@hospital.com`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700" 
                  disabled={loading}
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-5 w-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    `Sign in as ${roleConfig[selectedRole].label}`
                  )}
                </Button>
              </motion.div>
            </form>
            
            {/* Sign Up Button for Patients Only */}
            {selectedRole === ROLES.PATIENT && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-4 text-center"
              >
                <p className="text-sm text-gray-500">Don't have an account?</p>
                <Dialog open={showSignup} onOpenChange={setShowSignup}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="mt-2 w-full">
                      <UserPlus className="h-4 w-4 mr-2" />
                      Sign Up as Patient
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Patient Registration</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name</label>
                        <Input
                          placeholder="Enter your full name"
                          value={signupData.name}
                          onChange={(e) => setSignupData({...signupData, name: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          value={signupData.email}
                          onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Phone</label>
                        <Input
                          placeholder="Enter phone number"
                          value={signupData.phone}
                          onChange={(e) => setSignupData({...signupData, phone: e.target.value})}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Date of Birth</label>
                          <Input
                            type="date"
                            value={signupData.dob}
                            onChange={(e) => setSignupData({...signupData, dob: e.target.value})}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Gender</label>
                          <Select value={signupData.gender} onValueChange={(v) => setSignupData({...signupData, gender: v})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Blood Group</label>
                        <Select value={signupData.bloodGroup} onValueChange={(v) => setSignupData({...signupData, bloodGroup: v})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select blood group" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="A+">A+</SelectItem>
                            <SelectItem value="A-">A-</SelectItem>
                            <SelectItem value="B+">B+</SelectItem>
                            <SelectItem value="B-">B-</SelectItem>
                            <SelectItem value="O+">O+</SelectItem>
                            <SelectItem value="O-">O-</SelectItem>
                            <SelectItem value="AB+">AB+</SelectItem>
                            <SelectItem value="AB-">AB-</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Address</label>
                        <Input
                          placeholder="Enter your address"
                          value={signupData.address}
                          onChange={(e) => setSignupData({...signupData, address: e.target.value})}
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Creating Account..." : "Create Account"}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </motion.div>
            )}
            
            {/* Demo Credentials */}
            <motion.div 
              className="mt-6 p-3 bg-gray-50 rounded-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-xs text-center text-gray-500 font-medium">Demo Credentials</p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <p className="font-semibold text-gray-700">Admin</p>
                  <p className="text-gray-400">admin@med.com</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-700">Doctor</p>
                  <p className="text-gray-400">doctor@med.com</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-700">Patient</p>
                  <p className="text-gray-400">patient@med.com</p>
                </div>
              </div>
              <p className="text-center text-xs text-gray-400 mt-2">Password: any</p>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default LoginPage

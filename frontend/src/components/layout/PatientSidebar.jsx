import * as React from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { 
  LayoutDashboard, 
  Calendar, 
  FileText,
  CreditCard,
  Menu,
  X,
  LogOut
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { motion, AnimatePresence } from "framer-motion"

const navItems = [
  { path: "/patient-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/book-appointment", label: "Book Appointment", icon: Calendar },
  { path: "/patient-prescriptions", label: "My Prescriptions", icon: FileText },
  { path: "/patient-payments", label: "Payments", icon: CreditCard },
]

const navItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.3,
      ease: "easeOut"
    }
  })
}

const NavItem = ({ item, isCollapsed, index }) => {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      animate="visible"
      variants={navItemVariants}
    >
      <NavLink
        to={item.path}
        className={({ isActive }) => `
          flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 relative
          ${isActive 
            ? "bg-blue-50 text-blue-600" 
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }
        `}
      >
        {({ isActive }) => (
          <>
            <motion.div
              className="relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <item.icon className="h-5 w-5" />
            </motion.div>
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            {isActive && (
              <motion.div 
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-r-full"
                layoutId="activeIndicator"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </>
        )}
      </NavLink>
    </motion.div>
  )
}

const SidebarContent = ({ isCollapsed, onNavigate }) => {
  const navigate = useNavigate()
  
  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("userEmail")
    navigate("/login")
  }

  return (
    <div className="flex flex-col h-full bg-white border-r">
      <div className="p-4 border-b">
        <motion.div 
          className="flex items-center gap-2"
          layout
        >
          <motion.div 
            className="h-8 w-8 bg-purple-600 rounded-lg flex items-center justify-center"
            whileHover={{ scale: 1.05, rotate: 3 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="text-white font-bold">M</span>
          </motion.div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span 
                className="font-semibold text-lg"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                MediCare
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
        {!isCollapsed && (
          <motion.p 
            className="text-xs text-gray-500 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Patient Portal
          </motion.p>
        )}
      </div>
      
      <nav className="flex-1 p-2 space-y-1 overflow-hidden">
        {navItems.map((item, index) => (
          <div key={item.path}>
            <NavItem item={item} isCollapsed={isCollapsed} index={index} />
          </div>
        ))}
      </nav>

      <div className="p-2 border-t">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            variant="ghost"
            className={`w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 ${isCollapsed ? 'px-2' : ''}`}
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            {!isCollapsed && <span className="ml-2">Logout</span>}
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

const PatientSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile Sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden fixed top-4 left-4 z-50">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </motion.div>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <motion.aside
        className={`
          hidden lg:flex flex-col border-r bg-white h-screen sticky top-0
          ${isCollapsed ? "w-16" : "w-64"}
        `}
        animate={{ width: isCollapsed ? 64 : 256 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 -right-3 z-10 h-6 w-6 rounded-full shadow-md border"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 0 : 180 }}
            transition={{ duration: 0.3 }}
          >
            {isCollapsed ? <Menu className="h-3 w-3" /> : <X className="h-3 w-3" />}
          </motion.div>
        </Button>
        <SidebarContent isCollapsed={isCollapsed} onNavigate={() => {}} />
      </motion.aside>
    </>
  )
}

export default PatientSidebar


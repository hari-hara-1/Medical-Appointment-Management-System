import * as React from "react"
import { Bell, Search, Menu, LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useNavigate } from "react-router-dom"

const Topbar = ({ onMenuClick }) => {
  const navigate = useNavigate()
  const userRole = localStorage.getItem("userRole") || "admin"
  const userEmail = localStorage.getItem("userEmail") || "admin@hospital.com"
  
  const getUserInfo = () => {
    switch (userRole) {
      case "doctor":
        return { name: "Dr. James Anderson", role: "Doctor", initials: "JA", color: "bg-green-100 text-green-600" }
      case "patient":
        return { name: "John Smith", role: "Patient", initials: "JS", color: "bg-purple-100 text-purple-600" }
      default:
        return { name: "Admin User", role: "Administrator", initials: "AD", color: "bg-blue-100 text-blue-600" }
    }
  }
  
  const userInfo = getUserInfo()

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("userEmail")
    navigate("/login")
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="hidden md:flex md:w-64 lg:w-80 items-center gap-2">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-9 bg-gray-50 border-gray-200"
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
              3
            </Badge>
          </Button>
          
          <div className="flex items-center gap-2 border-l pl-3 ml-1">
            <Avatar className="h-8 w-8">
              <AvatarImage src="" alt={userInfo.name} />
              <AvatarFallback className={userInfo.color}>
                {userInfo.initials}
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:block">
              <p className="text-sm font-medium">{userInfo.name}</p>
              <p className="text-xs text-gray-500">{userInfo.role}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="ml-2 text-red-500 hover:text-red-700">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Topbar

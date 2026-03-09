import * as React from "react"
import { Outlet } from "react-router-dom"
import PatientSidebar from "./PatientSidebar"
import Topbar from "./Topbar"

const PatientLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <PatientSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default PatientLayout


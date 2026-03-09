import * as React from "react"
import { Outlet } from "react-router-dom"
import AppSidebar from "./AppSidebar"
import Topbar from "./Topbar"

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout;

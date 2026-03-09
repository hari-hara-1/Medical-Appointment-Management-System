import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCog, CalendarCheck, DollarSign, Activity } from "lucide-react"

const stats = [
  {
    title: "Total Patients",
    value: "1,234",
    description: "Active patients in system",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Total Doctors",
    value: "45",
    description: "Qualified specialists",
    icon: UserCog,
    color: "bg-green-500",
  },
  {
    title: "Today's Appointments",
    value: "28",
    description: "Scheduled for today",
    icon: CalendarCheck,
    color: "bg-purple-500",
  },
  {
    title: "Total Revenue",
    value: "$45,678",
    description: "This month",
    icon: DollarSign,
    color: "bg-orange-500",
  },
]

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              You made 265 sales this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center">
                  <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                    <Activity className="h-4 w-4 text-gray-500" />
                  </div>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      New patient registered
                    </p>
                    <p className="text-sm text-gray-500">
                      2 minutes ago
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <button className="p-3 rounded-lg border bg-white hover:bg-gray-50 text-left text-sm">
                <Users className="h-4 w-4 mb-1" />
                Add Patient
              </button>
              <button className="p-3 rounded-lg border bg-white hover:bg-gray-50 text-left text-sm">
                <UserCog className="h-4 w-4 mb-1" />
                Add Doctor
              </button>
              <button className="p-3 rounded-lg border bg-white hover:bg-gray-50 text-left text-sm">
                <CalendarCheck className="h-4 w-4 mb-1" />
                New Appointment
              </button>
              <button className="p-3 rounded-lg border bg-white hover:bg-gray-50 text-left text-sm">
                <DollarSign className="h-4 w-4 mb-1" />
                View Payments
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage


import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const departmentSchema = z.object({
  name: z.string().min(2, "Department name is required"),
  location: z.string().min(2, "Location is required"),
  contact: z.string().min(10, "Contact number is required"),
})

const DepartmentForm = ({ department, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(departmentSchema),
    defaultValues: department || {
      name: "",
      location: "",
      contact: "",
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">Department Name</label>
        <Input id="name" {...register("name")} placeholder="Cardiology" />
        {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="location" className="text-sm font-medium">Location</label>
        <Input id="location" {...register("location")} placeholder="Building A, Floor 2" />
        {errors.location && <p className="text-sm text-red-500">{errors.location.message}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="contact" className="text-sm font-medium">Contact Number</label>
        <Input id="contact" {...register("contact")} placeholder="+1 234 567 8900" />
        {errors.contact && <p className="text-sm text-red-500">{errors.contact.message}</p>}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {department ? "Update Department" : "Add Department"}
        </Button>
      </div>
    </form>
  )
}

export default DepartmentForm

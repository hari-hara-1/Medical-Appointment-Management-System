import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const doctorSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  qualification: z.string().min(2, "Qualification is required"),
  specialization: z.string().min(1, "Specialization is required"),
  experience: z.string().min(1, "Experience is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
})

const DoctorForm = ({ doctor, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(doctorSchema),
    defaultValues: doctor || {
      name: "",
      qualification: "",
      specialization: "",
      experience: "",
      email: "",
      phone: "",
    },
  })

  const specialization = watch("specialization")

  const specializations = [
    "Cardiology",
    "Dermatology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "General Medicine",
    "ENT",
    "Ophthalmology",
    "Psychiatry",
    "Gynecology",
  ]

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">Full Name</label>
          <Input id="name" {...register("name")} placeholder="Dr. John Doe" />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>
        
        <div className="space-y-2">
          <label htmlFor="qualification" className="text-sm font-medium">Qualification</label>
          <Input id="qualification" {...register("qualification")} placeholder="MD, MBBS" />
          {errors.qualification && <p className="text-sm text-red-500">{errors.qualification.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="specialization" className="text-sm font-medium">Specialization</label>
          <Select value={specialization} onValueChange={(value) => setValue("specialization", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select specialization" />
            </SelectTrigger>
            <SelectContent>
              {specializations.map((spec) => (
                <SelectItem key={spec} value={spec}>{spec}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.specialization && <p className="text-sm text-red-500">{errors.specialization.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="experience" className="text-sm font-medium">Experience (years)</label>
          <Input id="experience" type="number" {...register("experience")} placeholder="5" />
          {errors.experience && <p className="text-sm text-red-500">{errors.experience.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <Input id="email" type="email" {...register("email")} placeholder="doctor@hospital.com" />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium">Phone</label>
          <Input id="phone" {...register("phone")} placeholder="+1 234 567 8900" />
          {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {doctor ? "Update Doctor" : "Add Doctor"}
        </Button>
      </div>
    </form>
  )
}

export default DoctorForm

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const appointmentSchema = z.object({
  patientId: z.string().min(1, "Patient is required"),
  doctorId: z.string().min(1, "Doctor is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  symptoms: z.string().min(5, "Symptoms description is required"),
})

const AppointmentForm = ({ appointment, patients, doctors, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: appointment || {
      patientId: "",
      doctorId: "",
      date: "",
      time: "",
      symptoms: "",
    },
  })

  const selectedPatient = watch("patientId")
  const selectedDoctor = watch("doctorId")

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="patient" className="text-sm font-medium">Patient</label>
          <Select value={selectedPatient} onValueChange={(value) => setValue("patientId", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select patient" />
            </SelectTrigger>
            <SelectContent>
              {patients.map((patient) => (
                <SelectItem key={patient.id} value={String(patient.id)}>{patient.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.patientId && <p className="text-sm text-red-500">{errors.patientId.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="doctor" className="text-sm font-medium">Doctor</label>
          <Select value={selectedDoctor} onValueChange={(value) => setValue("doctorId", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select doctor" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map((doctor) => (
                <SelectItem key={doctor.id} value={String(doctor.id)}>{doctor.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.doctorId && <p className="text-sm text-red-500">{errors.doctorId.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="date" className="text-sm font-medium">Date</label>
          <Input id="date" type="date" {...register("date")} />
          {errors.date && <p className="text-sm text-red-500">{errors.date.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="time" className="text-sm font-medium">Time</label>
          <Input id="time" type="time" {...register("time")} />
          {errors.time && <p className="text-sm text-red-500">{errors.time.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="symptoms" className="text-sm font-medium">Symptoms</label>
        <Textarea id="symptoms" {...register("symptoms")} placeholder="Describe symptoms" />
        {errors.symptoms && <p className="text-sm text-red-500">{errors.symptoms.message}</p>}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {appointment ? "Update Appointment" : "Book Appointment"}
        </Button>
      </div>
    </form>
  )
}

export default AppointmentForm

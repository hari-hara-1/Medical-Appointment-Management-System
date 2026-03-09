import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const prescriptionSchema = z.object({
  appointmentId: z.string().min(1, "Appointment is required"),
  diagnosis: z.string().min(2, "Diagnosis is required"),
  medicine: z.string().min(2, "Medicine is required"),
  dosage: z.string().min(2, "Dosage is required"),
  duration: z.string().min(1, "Duration is required"),
})

const PrescriptionForm = ({ prescription, appointments, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(prescriptionSchema),
    defaultValues: prescription || {
      appointmentId: "",
      diagnosis: "",
      medicine: "",
      dosage: "",
      duration: "",
    },
  })

  const selectedAppointment = watch("appointmentId")

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="appointment" className="text-sm font-medium">Appointment</label>
        <Select value={selectedAppointment} onValueChange={(value) => setValue("appointmentId", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select appointment" />
          </SelectTrigger>
          <SelectContent>
            {appointments.map((apt) => (
              <SelectItem key={apt.id} value={String(apt.id)}>
                {apt.patientName} - {apt.doctorName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.appointmentId && <p className="text-sm text-red-500">{errors.appointmentId.message}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="diagnosis" className="text-sm font-medium">Diagnosis</label>
        <Textarea id="diagnosis" {...register("diagnosis")} placeholder="Enter diagnosis" />
        {errors.diagnosis && <p className="text-sm text-red-500">{errors.diagnosis.message}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="medicine" className="text-sm font-medium">Medicine</label>
        <Textarea id="medicine" {...register("medicine")} placeholder="Enter medicines" />
        {errors.medicine && <p className="text-sm text-red-500">{errors.medicine.message}</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="dosage" className="text-sm font-medium">Dosage</label>
          <Input id="dosage" {...register("dosage")} placeholder="1 tablet twice daily" />
          {errors.dosage && <p className="text-sm text-red-500">{errors.dosage.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="duration" className="text-sm font-medium">Duration</label>
          <Input id="duration" {...register("duration")} placeholder="7 days" />
          {errors.duration && <p className="text-sm text-red-500">{errors.duration.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {prescription ? "Update Prescription" : "Add Prescription"}
        </Button>
      </div>
    </form>
  )
}

export default PrescriptionForm

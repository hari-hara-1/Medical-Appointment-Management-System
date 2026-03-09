import api from "./api"

// Mock data
const mockAppointments = [
  { id: 1, patientId: 1, patientName: "John Smith", doctorId: 1, doctorName: "Dr. James Anderson", date: "2024-01-15", time: "09:00", status: "Scheduled", symptoms: "Chest pain" },
  { id: 2, patientId: 2, patientName: "Sarah Johnson", doctorId: 2, doctorName: "Dr. Lisa Martinez", date: "2024-01-15", time: "10:30", status: "Completed", symptoms: "Headache" },
  { id: 3, patientId: 3, patientName: "Michael Brown", doctorId: 3, doctorName: "Dr. David Chen", date: "2024-01-16", time: "11:00", status: "Scheduled", symptoms: "Knee pain" },
  { id: 4, patientId: 4, patientName: "Emily Davis", doctorId: 4, doctorName: "Dr. Emily Taylor", date: "2024-01-16", time: "14:00", status: "Cancelled", symptoms: "Fever" },
  { id: 5, patientId: 5, patientName: "Robert Wilson", doctorId: 5, doctorName: "Dr. Michael Lee", date: "2024-01-17", time: "09:30", status: "Scheduled", symptoms: "Skin rash" },
]

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const getAppointments = async () => {
  try {
    await delay(500)
    return { data: mockAppointments }
  } catch (error) {
    throw error
  }
}

export const getAppointmentById = async (id) => {
  try {
    await delay(300)
    const appointment = mockAppointments.find(a => a.id === id)
    return { data: appointment }
  } catch (error) {
    throw error
  }
}

export const createAppointment = async (data) => {
  try {
    await delay(500)
    const newAppointment = { ...data, id: mockAppointments.length + 1, status: "Scheduled" }
    mockAppointments.push(newAppointment)
    return { data: newAppointment }
  } catch (error) {
    throw error
  }
}

export const updateAppointment = async (id, data) => {
  try {
    await delay(500)
    const index = mockAppointments.findIndex(a => a.id === id)
    if (index !== -1) {
      mockAppointments[index] = { ...mockAppointments[index], ...data }
      return { data: mockAppointments[index] }
    }
    throw new Error("Appointment not found")
  } catch (error) {
    throw error
  }
}

export const deleteAppointment = async (id) => {
  try {
    await delay(500)
    const index = mockAppointments.findIndex(a => a.id === id)
    if (index !== -1) {
      mockAppointments.splice(index, 1)
      return { data: true }
    }
    throw new Error("Appointment not found")
  } catch (error) {
    throw error
  }
}

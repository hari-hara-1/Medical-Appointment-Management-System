import api from "./api"

// Mock data
const mockDoctors = [
  { id: 1, name: "Dr. James Anderson", specialization: "Cardiology", qualification: "MD, FACC", experience: 15, email: "james@hospital.com", phone: "555-1001" },
  { id: 2, name: "Dr. Lisa Martinez", specialization: "Neurology", qualification: "MD, PhD", experience: 12, email: "lisa@hospital.com", phone: "555-1002" },
  { id: 3, name: "Dr. David Chen", specialization: "Orthopedics", qualification: "MD, FAAOS", experience: 10, email: "david@hospital.com", phone: "555-1003" },
  { id: 4, name: "Dr. Emily Taylor", specialization: "Pediatrics", qualification: "MD, FAAP", experience: 8, email: "emily@hospital.com", phone: "555-1004" },
  { id: 5, name: "Dr. Michael Lee", specialization: "Dermatology", qualification: "MD, FAAD", experience: 14, email: "michael@hospital.com", phone: "555-1005" },
]

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const getDoctors = async () => {
  try {
    await delay(500)
    return { data: mockDoctors }
  } catch (error) {
    throw error
  }
}

export const getDoctorById = async (id) => {
  try {
    await delay(300)
    const doctor = mockDoctors.find(d => d.id === id)
    return { data: doctor }
  } catch (error) {
    throw error
  }
}

export const createDoctor = async (data) => {
  try {
    await delay(500)
    const newDoctor = { ...data, id: mockDoctors.length + 1 }
    mockDoctors.push(newDoctor)
    return { data: newDoctor }
  } catch (error) {
    throw error
  }
}

export const updateDoctor = async (id, data) => {
  try {
    await delay(500)
    const index = mockDoctors.findIndex(d => d.id === id)
    if (index !== -1) {
      mockDoctors[index] = { ...mockDoctors[index], ...data }
      return { data: mockDoctors[index] }
    }
    throw new Error("Doctor not found")
  } catch (error) {
    throw error
  }
}

export const deleteDoctor = async (id) => {
  try {
    await delay(500)
    const index = mockDoctors.findIndex(d => d.id === id)
    if (index !== -1) {
      mockDoctors.splice(index, 1)
      return { data: true }
    }
    throw new Error("Doctor not found")
  } catch (error) {
    throw error
  }
}

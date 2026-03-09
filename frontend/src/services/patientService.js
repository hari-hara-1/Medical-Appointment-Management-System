import api from "./api"

// Mock data for initial development
const mockPatients = [
  { id: 1, name: "John Smith", gender: "Male", bloodGroup: "O+", email: "john@example.com", phone: "555-0101", dob: "1990-05-15", address: "123 Main St" },
  { id: 2, name: "Sarah Johnson", gender: "Female", bloodGroup: "A+", email: "sarah@example.com", phone: "555-0102", dob: "1985-08-22", address: "456 Oak Ave" },
  { id: 3, name: "Michael Brown", gender: "Male", bloodGroup: "B+", email: "michael@example.com", phone: "555-0103", dob: "1978-03-10", address: "789 Pine Rd" },
  { id: 4, name: "Emily Davis", gender: "Female", bloodGroup: "AB+", email: "emily@example.com", phone: "555-0104", dob: "1995-12-01", address: "321 Elm St" },
  { id: 5, name: "Robert Wilson", gender: "Male", bloodGroup: "O-", email: "robert@example.com", phone: "555-0105", dob: "1982-07-18", address: "654 Maple Dr" },
]

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const getPatients = async () => {
  try {
    await delay(500)
    return { data: mockPatients }
  } catch (error) {
    throw error
  }
}

export const getPatientById = async (id) => {
  try {
    await delay(300)
    const patient = mockPatients.find(p => p.id === id)
    return { data: patient }
  } catch (error) {
    throw error
  }
}

export const createPatient = async (data) => {
  try {
    await delay(500)
    const newPatient = { ...data, id: mockPatients.length + 1 }
    mockPatients.push(newPatient)
    return { data: newPatient }
  } catch (error) {
    throw error
  }
}

export const updatePatient = async (id, data) => {
  try {
    await delay(500)
    const index = mockPatients.findIndex(p => p.id === id)
    if (index !== -1) {
      mockPatients[index] = { ...mockPatients[index], ...data }
      return { data: mockPatients[index] }
    }
    throw new Error("Patient not found")
  } catch (error) {
    throw error
  }
}

export const deletePatient = async (id) => {
  try {
    await delay(500)
    const index = mockPatients.findIndex(p => p.id === id)
    if (index !== -1) {
      mockPatients.splice(index, 1)
      return { data: true }
    }
    throw new Error("Patient not found")
  } catch (error) {
    throw error
  }
}

import api from "./api"

// Mock data for prescriptions
const mockPrescriptions = [
  {
    id: 1,
    appointmentId: 1,
    patientId: 1,
    patientName: "John Smith",
    doctorId: 1,
    doctorName: "Dr. James Anderson",
    diagnosis: "Acute Bronchitis",
    kco: "Previous history of asthma",
    medicines: "Amoxicillin 500mg, Cetirizine 10mg",
    dosage: "1 tablet thrice daily",
    duration: "7 days",
    notes: "Complete full course of antibiotics",
    date: "2024-01-15"
  },
  {
    id: 2,
    appointmentId: 2,
    patientId: 2,
    patientName: "Sarah Johnson",
    doctorId: 2,
    doctorName: "Dr. Lisa Martinez",
    diagnosis: "Migraine",
    kco: "Family history of migraines",
    medicines: "Sumatriptan 50mg, Paracetamol 500mg",
    dosage: "1 tablet when needed",
    duration: "5 days",
    notes: "Avoid bright lights and loud noises",
    date: "2024-01-15"
  },
  {
    id: 3,
    appointmentId: 3,
    patientId: 3,
    patientName: "Michael Brown",
    doctorId: 3,
    doctorName: "Dr. David Chen",
    diagnosis: "ACL Sprain",
    kco: "Previous sports injury",
    medicines: "Diclofenac gel, Ibuprofen 400mg",
    dosage: "Apply gel twice daily, 1 tablet twice daily",
    duration: "14 days",
    notes: "Rest and physiotherapy recommended",
    date: "2024-01-16"
  }
]

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const getPrescriptions = async () => {
  try {
    await delay(500)
    return { data: mockPrescriptions }
  } catch (error) {
    throw error
  }
}

export const getPrescriptionById = async (id) => {
  try {
    await delay(300)
    const prescription = mockPrescriptions.find(p => p.id === id)
    return { data: prescription }
  } catch (error) {
    throw error
  }
}

export const getPrescriptionsByPatient = async (patientId) => {
  try {
    await delay(300)
    const prescriptions = mockPrescriptions.filter(p => p.patientId === patientId)
    return { data: prescriptions }
  } catch (error) {
    throw error
  }
}

export const getPrescriptionsByDoctor = async (doctorId) => {
  try {
    await delay(300)
    const prescriptions = mockPrescriptions.filter(p => p.doctorId === doctorId)
    return { data: prescriptions }
  } catch (error) {
    throw error
  }
}

export const createPrescription = async (data) => {
  try {
    await delay(500)
    const newPrescription = { 
      ...data, 
      id: mockPrescriptions.length + 1,
      date: new Date().toISOString().split('T')[0]
    }
    mockPrescriptions.push(newPrescription)
    return { data: newPrescription }
  } catch (error) {
    throw error
  }
}

export const updatePrescription = async (id, data) => {
  try {
    await delay(500)
    const index = mockPrescriptions.findIndex(p => p.id === id)
    if (index !== -1) {
      mockPrescriptions[index] = { ...mockPrescriptions[index], ...data }
      return { data: mockPrescriptions[index] }
    }
    throw new Error("Prescription not found")
  } catch (error) {
    throw error
  }
}

export const deletePrescription = async (id) => {
  try {
    await delay(500)
    const index = mockPrescriptions.findIndex(p => p.id === id)
    if (index !== -1) {
      mockPrescriptions.splice(index, 1)
      return { data: true }
    }
    throw new Error("Prescription not found")
  } catch (error) {
    throw error
  }
}


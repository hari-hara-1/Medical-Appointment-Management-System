import api from "./api"

// Mock data
const mockPayments = [
  { id: 1, appointmentId: 1, appointment: "John Smith - Dr. James Anderson", amount: 150.00, mode: "Card", status: "Paid", date: "2024-01-15" },
  { id: 2, appointmentId: 2, appointment: "Sarah Johnson - Dr. Lisa Martinez", amount: 200.00, mode: "Cash", status: "Paid", date: "2024-01-15" },
  { id: 3, appointmentId: 3, appointment: "Michael Brown - Dr. David Chen", amount: 175.00, mode: "Card", status: "Pending", date: "2024-01-16" },
  { id: 4, appointmentId: 4, appointment: "Emily Davis - Dr. Emily Taylor", amount: 100.00, mode: "UPI", status: "Cancelled", date: "2024-01-16" },
  { id: 5, appointmentId: 5, appointment: "Robert Wilson - Dr. Michael Lee", amount: 125.00, mode: "Card", status: "Paid", date: "2024-01-17" },
]

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const getPayments = async () => {
  try {
    await delay(500)
    return { data: mockPayments }
  } catch (error) {
    throw error
  }
}

export const getPaymentById = async (id) => {
  try {
    await delay(300)
    const payment = mockPayments.find(p => p.id === id)
    return { data: payment }
  } catch (error) {
    throw error
  }
}

export const createPayment = async (data) => {
  try {
    await delay(500)
    const newPayment = { ...data, id: mockPayments.length + 1 }
    mockPayments.push(newPayment)
    return { data: newPayment }
  } catch (error) {
    throw error
  }
}

export const updatePayment = async (id, data) => {
  try {
    await delay(500)
    const index = mockPayments.findIndex(p => p.id === id)
    if (index !== -1) {
      mockPayments[index] = { ...mockPayments[index], ...data }
      return { data: mockPayments[index] }
    }
    throw new Error("Payment not found")
  } catch (error) {
    throw error
  }
}

export const deletePayment = async (id) => {
  try {
    await delay(500)
    const index = mockPayments.findIndex(p => p.id === id)
    if (index !== -1) {
      mockPayments.splice(index, 1)
      return { data: true }
    }
    throw new Error("Payment not found")
  } catch (error) {
    throw error
  }
}

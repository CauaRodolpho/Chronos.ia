import {
  type SimulationFormData,
  type SimulationRecord,
} from '@/data/simulation'
import { parseSimulationStorage } from '@/utils/simulation-storage'

const LOCAL_STORAGE_KEY = 'simulation-data'
function readRecords() {
  try {
    return parseSimulationStorage(localStorage.getItem(LOCAL_STORAGE_KEY))
  } catch {
    return []
  }
}

export const useSimulationStorage = () => {
  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const record: SimulationRecord = { ...formData, id }

    const savedData = readRecords()

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([...savedData, record]),
    )

    return id
  }

  const getFormData = (id: string) => {
    const savedData = readRecords()
    return savedData.find((record) => record.id === id) || null
  }

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const savedData = readRecords()

    const updated = savedData.map((record) =>
      record.id === id ? { ...data } : record,
    )

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const getAllSimulations = () => {
    return readRecords()
  }

  const deleteSimulation = (id: string) => {
    const savedData = readRecords()

    const updated = savedData.filter((record) => record.id !== id)

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  return {
    saveFormData,
    getFormData,
    updateSimulation,
    getAllSimulations,
    deleteSimulation,
  }
}

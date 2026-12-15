import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { type SimulationFormData, simulationFormSteps } from '@/data/simulation'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'

import { FormStep } from './FormStep'
import { StepProgress } from './Progress'

export const SimulationForm = () => {
  const { saveFormData } = useSimulationStorage()
  const navigate = useNavigate()

  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [storageError, setStorageError] = useState('')
  const [formData, setFormData] = useState<SimulationFormData>(
    {} as SimulationFormData,
  )
  const totalSteps = simulationFormSteps.length
  const currentStep = simulationFormSteps[currentStepIndex]

  const handleNextStep = (value: string) => {
    const updatedFormData = { ...formData, [currentStep.id]: value }
    setFormData(updatedFormData)

    setStorageError('')

    if (currentStepIndex + 1 > totalSteps - 1) {
      try {
        const id = saveFormData(updatedFormData)
        void navigate(`/resultado/${id}`)
      } catch {
        setStorageError(
          'Não foi possível salvar no navegador. Libere espaço ou permita o armazenamento e tente novamente; os dados deste formulário continuam aqui.',
        )
      }
      return
    }

    setCurrentStepIndex((prev) => prev + 1)
  }

  const handlePreviousStep = (value: string) => {
    if (currentStepIndex === 0) {
      return
    }

    setFormData((previous) => ({ ...previous, [currentStep.id]: value }))

    setCurrentStepIndex((prev) => prev - 1)
  }

  return (
    <>
      {storageError && (
        <p role="alert" className="mb-4 text-sm text-red-400">
          {storageError}
        </p>
      )}
      <StepProgress
        currentStep={currentStepIndex + 1}
        totalSteps={totalSteps}
      />
      <FormStep
        key={currentStep.id}
        {...currentStep}
        initialValue={
          formData[currentStep.id as keyof SimulationFormData] ?? ''
        }
        onBack={handlePreviousStep}
        onNext={handleNextStep}
        hideBackButton={currentStepIndex === 0}
      />
    </>
  )
}

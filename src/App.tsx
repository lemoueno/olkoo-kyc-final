// App.tsx — Root component
import { useState, useCallback } from 'react'
import Card       from './components/Card'
import CardHeader from './components/CardHeader'
import Stepper    from './components/Stepper'
import Step1 from './pages/Step1'
import Step2 from './pages/Step2'
import Step3 from './pages/Step3'
import Step4 from './pages/Step4'
import Step5 from './pages/Step5'
import Step6 from './pages/Step6'
import { FormData, IDType } from './types'

const TOTAL_STEPS = 5

const INITIAL_FORM: FormData = {
  fname:       '',
  lname:       '',
  dob:         '',
  nationality: '',
  address:     '',
  city:        '',
  postal:      '',
}

export default function App() {
  const [step,       setStep]       = useState<number>(1)
  const [form,       setForm]       = useState<FormData>(INITIAL_FORM)
  const [selectedID, setSelectedID] = useState<IDType>('passport')

  function goTo(n: number)  { setStep(n) }
  function goBack()         { if (step > 1 && step <= 5) setStep(s => s - 1) }

  const onChange = useCallback((key: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }, [])

  const pages: Record<number, JSX.Element> = {
    1: <Step1 onNext={() => goTo(2)} />,
    2: <Step2 form={form} onChange={onChange} onNext={() => goTo(3)} />,
    3: <Step3 selectedID={selectedID} onSelectID={setSelectedID} onNext={() => goTo(4)} />,
    4: <Step4 onNext={() => goTo(5)} />,
    5: <Step5 form={form} selectedID={selectedID} onEdit={goTo} onSubmit={() => goTo(6)} />,
    6: <Step6 />,
  }

  return (
    <Card>
      <CardHeader step={step} total={TOTAL_STEPS} onBack={goBack} />
      {pages[step]}
      {step < 6 && <Stepper current={Math.min(step, TOTAL_STEPS)} total={TOTAL_STEPS} />}
    </Card>
  )
}

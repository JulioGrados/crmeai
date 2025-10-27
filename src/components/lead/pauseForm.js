import {
  Input,
  TextArea,
  Form,
  Spin,
  FormItem,
  Alert,
  ButtonForm
} from '../base'

import { useStorage, useDeals } from '../../hooks'
import { FormBody, FormFooter } from '../base/form/styles'

export const PauseForm = ({ deal, onSuccess }) => {
  const { storage, setItem, cleanStorage } = useStorage({})
  const { update, loading, reload, error } = useDeals()

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSubmit = async () => {
    const resp = await update(deal._id, { ...storage, status: 'Pausado' })
    if (resp.success) {
      reload()
      cleanStorage()
      onSuccess && onSuccess()
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormBody>
        <FormItem label='Motivo de pausar el trato'>
          <Input
            placeholder='Motivo'
            name='pauseReason'
            required
            value={storage.pauseReason}
            onChange={handleChange}
          />
        </FormItem>
        <FormItem label='Nota'>
          <TextArea
            placeholder='Nota'
            name='pauseNote'
            value={storage.pauseNote}
            onChange={handleChange}
          />
        </FormItem>

        {error && <Alert type='error'>{error}</Alert>}
      </FormBody>
      <FormFooter>
        <ButtonForm disabled={loading} type='submit'>
          {loading && <Spin isCenter={false} />} Pausar negocio
        </ButtonForm>
      </FormFooter>
    </Form>
  )
}

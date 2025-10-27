import {
  Input,
  TextArea,
  Form,
  Spin,
  FormItem,
  Alert,
  ButtonForm
} from '../base'

import { useState } from 'react'

import { useStorage, useDeals, useProgress } from '../../hooks'

import { FormBody, FormFooter } from '../base/form/styles'
import { SelectLost } from './selectLost'

export const LostForm = ({ deal, onSuccess }) => {
  const { storage, setItem, cleanStorage } = useStorage({ lostReason: 'Nunca contestó llamadas ni whatsapps' })
  const { update, loading, reload, error } = useDeals()
  const [disabled, setDisabled] = useState(false)
  const { progresses } = useProgress({ pipe: 'deals' })

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSubmit = async () => {
    setDisabled(true)
    const statusProgress =
      progresses && progresses.find(item => item.key === 'lost')
    const resp = await update(deal._id, {
      ...storage,
      status: 'Perdido'
      // progress: {
      //   name: statusProgress.name,
      //   ref: statusProgress._id
      // }
    })
    if (resp.success) {
      setDisabled(false)
    }
  }

  const handleSelectLost = lost => {
    setItem('lostReason', lost.value)
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormBody>
        <FormItem label='Motivo De perder al usuario'>
          <SelectLost
            value={storage.lostReason}
            onSelect={handleSelectLost}
          />
        </FormItem>
        <FormItem label='Nota'>
          <TextArea
            placeholder='Nota'
            name='lostNote'
            value={storage.lostNote}
            onChange={handleChange}
          />
        </FormItem>

        {error && <Alert type='error'>{error}</Alert>}
      </FormBody>
      <FormFooter>
        <ButtonForm disabled={disabled} type='submit'>
          {disabled && <Spin isCenter={false} />} Negocio perdido
        </ButtonForm>
      </FormFooter>
    </Form>
  )
}

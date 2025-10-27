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

import { useStorage, useDeals, useProgress, useSession } from '../../hooks'

import { FormBody, FormFooter } from '../base/form/styles'
import { SelectReassigned } from './selectReassigned'

export const ReassignedForm = ({ deal, onSuccess }) => {
  const { storage, setItem, cleanStorage } = useStorage({ })
  const { update, loading, reload, error } = useDeals()
  const [disabled, setDisabled] = useState(false)
  const { progresses } = useProgress({ pipe: 'deals' })
  const { loggedUser } = useSession()

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSubmit = async () => {
    setDisabled(true)
    const statusProgress =
      progresses && progresses.find(item => item.key === 'initial')

    const resp = await update(deal._id, {
      ...storage,
      status: 'Abierto',
      reassigned: true,
      progress: {
        name: statusProgress.name,
        ref: statusProgress._id
      },
      assessor: {
        username: loggedUser.username,
        ref: loggedUser._id
      }
    })
    if (resp.success) {
      cleanStorage()
      onSuccess(false)
      setDisabled(false)
    }
  }

  const handleSelectReassigned = lost => {
    setItem('reassignedReason', lost.value)
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormBody>
        <FormItem label='Motivo De reasignar el usuario'>
          <SelectReassigned
            value={storage.reassignedReason}
            onSelect={handleSelectReassigned}
          />
        </FormItem>
        <FormItem label='Nota'>
          <TextArea
            placeholder='Nota'
            name='reassignedNote'
            value={storage.reassignedNote}
            onChange={handleChange}
          />
        </FormItem>

        {error && <Alert type='error'>{error}</Alert>}
      </FormBody>
      <FormFooter>
        <ButtonForm disabled={disabled} type='submit'>
          {disabled && <Spin isCenter={false} />} Negocio Reasignado
        </ButtonForm>
      </FormFooter>
    </Form>
  )
}

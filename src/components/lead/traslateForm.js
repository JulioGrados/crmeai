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
import { SelectLost } from './selectLost'
import { SelectAssessor } from '../assessor/selectAssessor'

export const TraslateForm = ({ deal, onSuccess }) => {
  const { loggedUser } = useSession()
  const { storage, setItem, cleanStorage } = useStorage({
    assessor: {
      username: loggedUser.username,
      ref: loggedUser._id
    }
  })
  const { update, loading, reload, error } = useDeals()
  const [disabled, setDisabled] = useState(false)

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSubmit = async () => {
    setDisabled(true)
    const resp = await update(deal._id, {
      ...storage,
      traslateReason: storage.traslateNote,
      traslate: true,
      assessor: {
        username: storage.assessor.username,
        ref: storage.assessor.ref ? storage.assessor.ref : storage.assessor._id
      },
      previousAssessor: {
        username: loggedUser.username,
        ref: loggedUser._id
      }
    })
    if (resp.success) {
      setDisabled(false)
      // reload()
      cleanStorage()
      onSuccess && onSuccess()
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormBody>
        <FormItem label='Asesor a trasladar trato'>
          <SelectAssessor
            name='assessor'
            assessor={storage.assessor}
            onChange={handleChange}
            general
          />
        </FormItem>
        <FormItem label='Nota'>
          <TextArea
            placeholder='Nota'
            name='traslateNote'
            value={storage.traslateNote}
            onChange={handleChange}
          />
        </FormItem>

        {error && <Alert type='error'>{error}</Alert>}
      </FormBody>
      <FormFooter>
        <ButtonForm disabled={disabled} type='submit'>
          {disabled && <Spin isCenter={false} />} Negocio trasladado
        </ButtonForm>
      </FormFooter>
    </Form>
  )
}

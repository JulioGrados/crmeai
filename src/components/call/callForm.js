import moment from 'moment'
import {
  Form,
  FormItem,
  Input,
  Spin,
  ButtonForm,
  ButtonFormWhite,
  Alert,
  TextArea,
  Checkbox
} from '../base'
import { SelectAssessor } from '../assessor/selectAssessor'
import {
  useCalls,
  useLeads,
  useStorage,
  useSession,
  useDeals
} from '../../hooks'

import { FormItemSection, FormFooter, FormBody, FormFooterBetween, ButtonFormButtons } from '../base/form/styles'
import { getFullDate } from 'utils/functions/call'
import { useState } from 'react'

export const CallForm = ({ onSuccess, call }) => {
  const { loggedUser } = useSession()
  const { deal, update: updateDeal } = useDeals()
  const { current } = useLeads()
  const [disabled, setDisabled] = useState(false)
  const { storage, setItem } = useStorage({
    ...call,
    deal,
    assigned: call
      ? call.assigned
      : {
          username: loggedUser.username,
          ref: loggedUser._id
        },
    date: moment(call ? call.date : undefined)
      .utc()
      .format('YYYY-MM-DD'),
    hour: call ? call.hour : moment().format('HH:mm')
  })

  const { loading, calls, error, create, update } = useCalls({
    dealId: deal._id
  })

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSubmit = async () => {
    setDisabled(true)
    const dataCall = {
      ...storage,
      fullDate: storage.date + ' ' + storage.hour,
      deal: deal._id,
      linked: {
        names: current.names ? current.names : current.firstName + ' ' + current.lastName,
        ref: current._id
      }
    }
    // console.log('dataCall', dataCall)

    if (dataCall.isCompleted) {
      if (!dataCall.note) {
        setItem('errorMsg', 'No puedes completar una llamada sin una nota.')
        setDisabled(false)
        return
      }
      if (moment(new Date()).isBefore(new Date(dataCall.fullDate))) {
        setItem('errorMsg', 'La fecha de llamada debe ser antes que la actual.')
        setDisabled(false)
        return
      }
    } else {
      if (moment(new Date()).isAfter(new Date(dataCall.fullDate))) {
        setItem(
          'errorMsg',
          'La fecha de llamada debe ser programada mayor a la fecha actual.'
        )
        setDisabled(false)
        return
      }
    }

    let resp
    let dealUpdate
    if (!call) {
      dataCall.number = calls.length + 1
      dataCall.name = 'Llamada ' + (calls.length + 1)
      dealUpdate = await updateDeal(deal._id, {
        startDate: new Date(dataCall.fullDate)
      })
      resp = await create(dataCall)
    } else {
      dealUpdate = await updateDeal(deal._id, {
        startDate: new Date(dataCall.fullDate)
      })
      resp = await update(call._id, dataCall)
    }
    if (resp.success && dealUpdate.success) {
      // console.log(dealUpdate)  && dealUpdate.success
      onSuccess && onSuccess(resp)
      setDisabled(false)
    } else {
      setDisabled(false)
    }

    // event.preventDefault()
  }

  const today = moment().startOf('day')
  const minDate = today.format('YYYY-MM-DD')
  const minTime = today
    .clone()
    .add(7, 'h')
    .format('HH:mm')
  const maxTime = today
    .clone()
    .add(20, 'h')
    .format('HH:mm')

  return (
    <Form onSubmit={handleSubmit}>
      <FormBody>
        <FormItemSection>
          <FormItem row label='Fecha'>
            <Input
              placeholder='Fecha'
              name='date'
              type='date'
              required
              min={minDate}
              value={storage.date}
              onChange={handleChange}
            />
          </FormItem>

          <FormItem row label='Hora'>
            <Input
              placeholder='Hora'
              name='hour'
              required
              min={minTime}
              max={maxTime}
              type='time'
              value={storage.hour}
              onChange={handleChange}
            />
          </FormItem>
        </FormItemSection>
        <FormItem label='Nota'>
          <TextArea
            placeholder='Nota'
            name='note'
            value={storage.note}
            onChange={handleChange}
            rows='5'
          />
        </FormItem>
        <FormItem label='Asesor'>
          <SelectAssessor
            name='assigned'
            assessor={storage.assigned}
            onChange={handleChange}
          />
        </FormItem>
      </FormBody>
      <FormFooter>
        <FormFooterBetween>
          <Checkbox
            name='isCompleted'
            value={storage.isCompleted}
            onChange={handleChange}
            label='Marcar como completada'
          />

          {error && <Alert type='error'>{error}</Alert>}
          {storage.errorMsg && <Alert type='error'>{storage.errorMsg}</Alert>}

          {(!call || !call.isCompleted) && (
            <ButtonFormButtons>
              <ButtonFormWhite
                disabled={disabled}
                onClick={onSuccess && onSuccess}
                type='button'
              >
                Cancelar
              </ButtonFormWhite>
              <ButtonForm disabled={disabled} type='submit'>
                {disabled && <Spin isCenter={false} />}{''}
                {call ? 'Actualizar' : 'Guardar'}
              </ButtonForm>
            </ButtonFormButtons>
          )}
        </FormFooterBetween>
      </FormFooter>
    </Form>
  )
}

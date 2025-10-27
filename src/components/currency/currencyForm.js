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
import { SelectCurrency } from './select'
import {
  useCalls,
  useLeads,
  useStorage,
  useSession,
  useDeals
} from '../../hooks'

import { FormItemSection, FormFooter, FormBody, FormFooterBetween, ButtonFormButtons } from '../base/form/styles'
import { getFullDate } from 'utils/functions/call'
import { useState, useEffect } from 'react'

import currenciesData from 'utils/functions/currencies'

export const CurrencyForm = ({ onSuccess }) => {
  const { deal, update, error } = useDeals()
  const [disabled, setDisabled] = useState(false)

  const [currency, setCurrency] = useState({})

  useEffect(() => {
    if (deal && deal.money) {
      setCurrency(deal.money)
    }
  }, [deal])

  const handleChange = (value, name) => {
    const option = currenciesData.find(item => item.code === value)
    setCurrency(option)
  }

  const handleSubmit = async () => {
    setDisabled(true)
    if (currency) {
      const resp = await update(deal._id, {
        money: currency
      })
      if (resp.success) {
        onSuccess && onSuccess(resp)
        setDisabled(false)
      } else {
        setDisabled(false)
      }
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormBody>
        <FormItem label='Seleccionar moneda'>
          <SelectCurrency
            currencies={currenciesData}
            name='assigned'
            currency={currency}
            onChange={handleChange}
          />
        </FormItem>
      </FormBody>
      <FormFooter>
          {error && <Alert type='error'>{error}</Alert>}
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
              {'Actualizar'}
            </ButtonForm>
          </ButtonFormButtons>
      </FormFooter>
    </Form>
  )
}

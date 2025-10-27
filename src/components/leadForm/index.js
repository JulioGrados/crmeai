import { Input, Form, Spin, FormItem, Alert, ButtonForm } from '../base'

import { useStorage, useLeads, useSession, usePipe } from '../../hooks'
import { dataToPayload } from 'utils/functions/user'

import { useEffect, useState } from 'react'

import {
  FormBody,
  FormFooter,
  FormItemAbsolute,
  FormItemRelative
} from '../base/form/styles'
import { SelectCoursesGeneral } from './selectCoursesGeneral'
import { SelectCurrency } from '../currency/select'
import { SelectCountry } from './selectCountry'
import { SelectOrigin } from './selectOrigin'
import { SelectDocument } from '../leadForm/selectDocument'
import currenciesData from 'utils/functions/currencies'

export const LeadForm = ({ onSuccess }) => {
  const [errorResp, setErrorResp] = useState('')
  const { storage, setItem, setItems, cleanStorage, setStorage } = useStorage(
    { country: 'Perú', mobileCode: '51', origin: 'facebook lead', currency: 'PEN' }
  )

  const { addorupdate, update, loading, error, reload } = useLeads()
  const { loggedUser } = useSession()

  useEffect(() => {
    setStorage({ country: 'Perú', mobileCode: '51', origin: 'facebook lead', currency: 'PEN' })
  }, [])

  const { pipe } = usePipe()
  // const disabled = user && user.status !== 'Abierto' && pipe === 'deals'

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSelectCountry = country => {
    // console.log(country)
    setItems({
      country: country.name,
      mobileCode: country.callingCode
    })
  }

  const handleSelectCurrency = currency => {
    setItem('currency', currency)
  }

  const handleSelectOrigin = origin => {
    // console.log(origin)
    setItems({
      origin: origin.value
    })
  }

  const handleDocument = document => {
    setItem('document', document.value)
  }

  const alertSuccess = () => {
    setItem('alertSuccess', 'El usuario se edito correctamente.')
    setTimeout(() => setItem('alertSuccess', ''), 2 * 1000)
  }

  const handleSubmit = async () => {
    setErrorResp('')
    const dataUser = dataToPayload(storage)
    dataUser.names = storage.firstName + ' ' + storage.lastName
    dataUser.courses = storage.courses
    dataUser.origin = storage.origin
    dataUser.currency = storage.currency
    dataUser.assessor = {
      username: loggedUser.username,
      ref: loggedUser._id
    }
    console.log('dataUser', dataUser)
    const resp = await addorupdate(dataUser)
    console.log('resp', resp)
    console.log('error', error)
    if (resp.success) {
      reload()
      cleanStorage()
      onSuccess && onSuccess()
    } else {
      setErrorResp(resp.message)
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormBody>
        <FormItem label='Nombres'>
          <Input
            placeholder='Agregar sus Nombres '
            name='firstName'
            required
            value={storage.firstName}
            onChange={handleChange}
          />
        </FormItem>
        <FormItem label='Apellidos'>
          <Input
            placeholder='Agregar sus Apellidos'
            name='lastName'
            required
            value={storage.lastName}
            onChange={handleChange}
          />
        </FormItem>
        <FormItem label='Tipo de documento'>
          <SelectDocument
            name='document'
            value={storage.document}
            onSelect={handleDocument}
          />
        </FormItem>
        <FormItem label='DNI'>
          <Input
            placeholder='Agregar su DNI'
            name='dni'
            type='number'
            value={storage.dni}
            onChange={handleChange}
          />
        </FormItem>
        <FormItem label='Email'>
          <Input
            placeholder='Agregar su email'
            name='email'
            type='email'
            required
            value={storage.email}
            onChange={handleChange}
          />
        </FormItem>
        <FormItem label='Origen'>
          <FormItemRelative>
            <SelectOrigin
              value={storage.origin}
              onSelect={handleSelectOrigin}
            />
          </FormItemRelative>
        </FormItem>
        <FormItem label='Curso'>
          <FormItemRelative>
            <SelectCoursesGeneral
              courses={storage.courses}
              onChange={handleChange}
            />
          </FormItemRelative>
        </FormItem>
        <FormItem label='País'>
          <SelectCountry
            value={storage.country}
            onSelect={handleSelectCountry}
          />
        </FormItem>
        <FormItem label='Moneda'>
          <SelectCurrency
            currencies={currenciesData}
            currency={storage.currency}
            onChange={handleSelectCurrency}
          />
        </FormItem>
        <FormItem label='Celular'>
          <FormItemRelative>
            <FormItemAbsolute>{'+' + storage.mobileCode}</FormItemAbsolute>
            <Input
              placeholder='Agregar su celular'
              name='mobile'
              type='number'
              required
              value={storage.mobile}
              onChange={handleChange}
              mobileCodePhone
            />
          </FormItemRelative>
        </FormItem>

        {/* <InfoLeadFields storage={storage} onChange={handleChange} /> */}
      </FormBody>
      {error ? <Alert type='error'>{error}</Alert> : errorResp && <Alert type='error'>{errorResp}</Alert>}
      {storage.alertSuccess && (
        <Alert type='alertSuccess'>{storage.alertSuccess}</Alert>
      )}
      <FormFooter>
        <ButtonForm disabled={loading} type='submit'>
          {loading && <Spin isCenter={false} />}{' '}
          {'Agregar'}
        </ButtonForm>
      </FormFooter>
    </Form>
  )
}

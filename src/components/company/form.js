import { useState } from 'react'
import toSlug from 'slug'
import {
  Form,
  FormItem,
  Spin,
  Alert,
  ButtonForm,
  ButtonFormWhite,
  Input
} from '../base'

import { LeadInfoBodyItemText, LeadButtons } from '../leadEdit/styles'
import { useCompanies } from '../../hooks'

import { SelectCountry } from '../leadForm/selectCountry'
import { removeSpaceWhite } from 'utils/functions/extra'

export const CompanyForm = ({ company, onSuccess, onCancel, onDelete }) => {
  const [data, changeData] = useState(company || {})
  const { create, update, loading, error } = useCompanies()

  const handleChange = (value, name) => {
    changeData({ ...data, [name]: value })
  }

  const handleSelect = (value, name) => {
    changeData({ ...data, country: value.name })
  }

  const handleSubmit = async () => {
    let resp
    data.slug = toSlug(data.name, { lower: true })
    data.send = removeSpaceWhite(data.send)
    data.ruc = removeSpaceWhite(data.ruc)
    if (!Object.keys(company).length > 0) {
      resp = await create(data)
    } else {
      resp = await update(company._id, data)
    }

    if (resp.success) {
      onSuccess({ ...resp, ref: resp._id })
    }
  }
  return (
      <Form onSubmit={handleSubmit}>
        <FormItem label='Nombre' isInfoLead>
          <LeadInfoBodyItemText>
            <Input
              placeholder='Nombre de la empresa'
              name='name'
              type='text'
              required
              value={data.name}
              onChange={handleChange}
            />
          </LeadInfoBodyItemText>
        </FormItem>
        <FormItem label='RUC' isInfoLead>
          <LeadInfoBodyItemText>
            <Input
              placeholder='RUC'
              name='ruc'
              type='text'
              required
              value={data.ruc}
              onChange={handleChange}
            />
          </LeadInfoBodyItemText>
        </FormItem>
        <FormItem label='Razón social' isInfoLead>
          <LeadInfoBodyItemText>
            <Input
              placeholder='Razón social'
              name='businessName'
              type='text'
              required
              value={data.businessName}
              onChange={handleChange}
            />
          </LeadInfoBodyItemText>
        </FormItem>
        <FormItem label='País' isInfoLead>
          <LeadInfoBodyItemText>
            <SelectCountry
              name='country'
              value={data.country}
              onSelect={handleSelect}
            />
          </LeadInfoBodyItemText>
        </FormItem>
        <FormItem label='Dirección' isInfoLead>
          <LeadInfoBodyItemText>
            <Input
              placeholder='Dirección'
              name='address'
              type='text'
              value={data.address}
              onChange={handleChange}
            />
          </LeadInfoBodyItemText>
        </FormItem>
        <FormItem label='Email' isInfoLead>
          <LeadInfoBodyItemText>
            <Input
              placeholder='Email'
              name='send'
              type='text'
              value={data.send}
              onChange={handleChange}
            />
          </LeadInfoBodyItemText>
        </FormItem>
        {error && <Alert type='error'>{error}</Alert>}
        <LeadButtons>
          <ButtonFormWhite onClick={onCancel} type='button' small>
            Cancelar
          </ButtonFormWhite>
          <ButtonForm type='submit' small>Guardar</ButtonForm>
        </LeadButtons>
      </Form>
  )
}

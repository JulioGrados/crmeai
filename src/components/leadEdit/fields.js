import { Input, FormItem } from '../base'
import { AddElemets } from '../leadForm/addElement'
import { AddItems } from '../leadForm/addItems'
import { SelectCountry } from '../leadForm/selectCountry'
import { SelectDocument } from '../leadForm/selectDocument'

import { LeadInfoBodyItemText } from './styles'

export const FieldsUser = ({ storage, onChange, onSelect, onDocument }) => {
  console.log('storage', storage)
  return (
    <>
      <FormItem label='Nombres' isInfoLead>
        <LeadInfoBodyItemText>
          <Input
            placeholder='Nombres'
            name='firstName'
            value={storage.firstName}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>

      <FormItem label='Apellidos' isInfoLead>
        <LeadInfoBodyItemText>
          <Input
            placeholder='Apellidos'
            name='lastName'
            value={storage.lastName}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>
      <FormItem label='Tipo de documento' isInfoLead>
        <LeadInfoBodyItemText>
          <SelectDocument
            name='document'
            value={storage.document}
            onSelect={onDocument}
          />
        </LeadInfoBodyItemText>
      </FormItem>
      <FormItem label='Nº de documento' isInfoLead>
        <LeadInfoBodyItemText>
          <Input
            placeholder='DNI'
            name='dni'
            value={storage.dni}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>

      <FormItem label='País' isInfoLead>
        <LeadInfoBodyItemText>
          <SelectCountry
            name='country'
            value={storage.country}
            onSelect={onSelect}
          />
        </LeadInfoBodyItemText>
      </FormItem>

      <FormItem label='Teléfono(s)' isInfoLead>
        <LeadInfoBodyItemText>
          <AddElemets
            type='mobile'
            value={storage.mobile}
            extras={storage.extras}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>

      <FormItem label='Email(s)' isInfoLead>
        <LeadInfoBodyItemText>
          <AddElemets
            type='email'
            value={storage.email}
            extras={storage.extras}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>
      <FormItem label='Nivel Académico' isInfoLead>
        <LeadInfoBodyItemText>
          <AddItems
            academicLevel={storage.academicLevel}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>
    </>
  )
}

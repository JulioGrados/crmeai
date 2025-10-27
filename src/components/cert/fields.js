import { Input, FormItem } from '../base'
import { SelectDocument } from '../leadForm/selectDocument'

import { LeadInfoBodyItemText } from '../leadEdit/styles'
import { SelectBeforename } from '../leadForm/selectBeforename'

export const FieldsUserCert = ({ storage, onChange, onBeforename }) => {
  // console.log('storage', storage)
  return (
    <>
      <FormItem label='Nombres Certificado' isInfoLead>
        <LeadInfoBodyItemText>
          <Input
            placeholder='Nombres certificado'
            name='firstNameCert'
            value={storage.firstNameCert}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>

      <FormItem label='Apellidos Certificado' isInfoLead>
        <LeadInfoBodyItemText>
          <Input
            placeholder='Apellidos certificado'
            name='lastNameCert'
            value={storage.lastNameCert}
            onChange={onChange}
          />
        </LeadInfoBodyItemText>
      </FormItem>
      <FormItem label='Ante nombre' isInfoLead>
        <LeadInfoBodyItemText>
          <SelectBeforename
            name='beforeName'
            value={storage.beforeName}
            onSelect={onBeforename}
          />
        </LeadInfoBodyItemText>
      </FormItem>
    </>
  )
}

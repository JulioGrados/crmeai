import {
  LeadInfoBody,
  LeadInfoBodyItem,
  LeadInfoBodyItemName,
  LeadInfoBodyItemText,
  LeadInfoBodyItemTextExtra
} from './styles'

import { getFullName } from 'utils/functions/user'

export const LeadEditInfo = ({
  firstName,
  lastName,
  dni,
  document,
  email,
  mobile,
  extras = [],
  background,
  mobileCode = '51'
}) => {
  const emails = extras.filter(extra => extra.type === 'email')
  const mobiles = extras.filter(extra => extra.type === 'mobile')

  return (
    <LeadInfoBody background={background}>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Nombres: </LeadInfoBodyItemName>
        <LeadInfoBodyItemText>
          {getFullName({ firstName, lastName })}
        </LeadInfoBodyItemText>
      </LeadInfoBodyItem>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Tipo de Doc: </LeadInfoBodyItemName>
        <LeadInfoBodyItemText>{document}</LeadInfoBodyItemText>
      </LeadInfoBodyItem>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Nº de Doc: </LeadInfoBodyItemName>
        <LeadInfoBodyItemText>{dni}</LeadInfoBodyItemText>
      </LeadInfoBodyItem>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Telefono(s): </LeadInfoBodyItemName>
        <LeadInfoBodyItemText>
          <div>
            <span>{mobileCode}{mobile}</span>
            <LeadInfoBodyItemTextExtra>(Principal)</LeadInfoBodyItemTextExtra>
          </div>
          {mobiles.map((extra, idx) => (
            <div key={idx}>
              <span>{mobileCode}{extra.value}</span>
              <LeadInfoBodyItemTextExtra>
                {'(' + extra.use + ')'}
              </LeadInfoBodyItemTextExtra>
            </div>
          ))}
        </LeadInfoBodyItemText>
      </LeadInfoBodyItem>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Email(s): </LeadInfoBodyItemName>
        <LeadInfoBodyItemText>
          <div>
            <span>{email}</span>
            <LeadInfoBodyItemTextExtra>(Principal)</LeadInfoBodyItemTextExtra>
          </div>
          {emails.map((extra, idx) => (
            <div key={idx}>
              <span>{extra.value}</span>
              <LeadInfoBodyItemTextExtra>
                {'(' + extra.use + ')'}
              </LeadInfoBodyItemTextExtra>
            </div>
          ))}
        </LeadInfoBodyItemText>
      </LeadInfoBodyItem>
    </LeadInfoBody>
  )
}

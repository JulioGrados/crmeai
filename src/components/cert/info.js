import {
  LeadInfoBody,
  LeadInfoBodyItem,
  LeadInfoBodyItemName,
  LeadInfoBodyItemText,
  LeadInfoBodyItemTextSpace
} from '../leadEdit/styles'

export const LeadEditInfoCert = ({
  firstNameCert,
  lastNameCert,
  beforeName,
  background
}) => {
  return (
    <LeadInfoBody background={background}>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Nombres Certificado: </LeadInfoBodyItemName>
        <LeadInfoBodyItemText>
          {firstNameCert}
        </LeadInfoBodyItemText>
      </LeadInfoBodyItem>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Apellidos Certificado: </LeadInfoBodyItemName>
        <LeadInfoBodyItemText>
          {lastNameCert}
        </LeadInfoBodyItemText>
      </LeadInfoBodyItem>
      <LeadInfoBodyItem>
        <LeadInfoBodyItemName>Antenombre: </LeadInfoBodyItemName>
        <LeadInfoBodyItemTextSpace>{beforeName}</LeadInfoBodyItemTextSpace>
      </LeadInfoBodyItem>
    </LeadInfoBody>
  )
}

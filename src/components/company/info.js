import {
  LeadInfoBody,
  LeadInfoBodyItem,
  LeadInfoBodyItemName,
  LeadInfoBodyItemText
} from '../leadEdit/styles'

import { CompanyInfoAdd, CompanyInfoAddText } from './styles'
import { IconCompany } from '../icons'
import { useState } from 'react'
import { SelectOrAddCompany } from './selectOrAddCompany'

export const CompanyInfo = ({ company = {}, changeShowEdit }) => {
  const [showAdd, changeShowAdd] = useState(false)

  const handleAddCompany = () => {
    // changeShowAdd(true)
    changeShowEdit(true)
  }
  return (
    <>
      {company.name
        ? (
        <>
          <LeadInfoBodyItem>
            <LeadInfoBodyItemName>Nombre: </LeadInfoBodyItemName>
            <LeadInfoBodyItemText>{company.name}</LeadInfoBodyItemText>
          </LeadInfoBodyItem>
          <LeadInfoBodyItem>
            <LeadInfoBodyItemName>RUC: </LeadInfoBodyItemName>
            <LeadInfoBodyItemText>{company.ruc}</LeadInfoBodyItemText>
          </LeadInfoBodyItem>
          <LeadInfoBodyItem>
            <LeadInfoBodyItemName>Razón Social: </LeadInfoBodyItemName>
            <LeadInfoBodyItemText>{company.businessName}</LeadInfoBodyItemText>
          </LeadInfoBodyItem>
        </>
          )
        : !showAdd
            ? (
        <CompanyInfoAdd>
          <IconCompany size='21px' />
          <CompanyInfoAddText onClick={handleAddCompany}>
            Vincular una empresa
          </CompanyInfoAddText>
        </CompanyInfoAdd>
              )
            : (
        <p>hola</p>
              )}
    </>
  )
}

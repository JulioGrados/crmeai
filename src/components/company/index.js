import { useState } from 'react'
import { IconPencil } from '../icons'

import {
  LeadHeader,
  LeadHeaderTitle,
  LeadHeaderEdit,
  LeadInfoBody
} from '../leadEdit/styles'
import { CompanyInfo } from './info'
import { useCompanies } from '../../hooks'
import { SelectOrAddCompany } from './selectOrAddCompany'

export const Company = ({ company = {} }) => {
  const [showEdit, changeShowEdit] = useState(false)

  const handleChangeShow = () => changeShowEdit(!showEdit)
  // console.log('company', company)
  return (
    <>
      <LeadHeader>
        <LeadHeaderTitle>Empresa</LeadHeaderTitle>
        {!showEdit && Object.keys(company).length > 0 && (
          <LeadHeaderEdit onClick={handleChangeShow}>
            <IconPencil color='#010101' size='15px' />
          </LeadHeaderEdit>
        )}
      </LeadHeader>

      {!showEdit && (
        <LeadInfoBody>
          <CompanyInfo company={company} changeShowEdit={value => changeShowEdit(value)} />
        </LeadInfoBody>
      )}

      {showEdit && (
        <LeadInfoBody>
          <SelectOrAddCompany
            currentCompany={company}
            onSuccess={handleChangeShow}
          />
        </LeadInfoBody>
      )}
    </>
  )
}

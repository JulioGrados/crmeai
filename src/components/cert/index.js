import { useState } from 'react'
import { IconPencil } from '../icons'
import { LeadEditInfoCert } from './info'
import { useLeads } from '../../hooks'

import { LeadHeader, LeadHeaderTitle, LeadHeaderEdit } from '../leadEdit/styles'
import { LeadEditFormCert } from './form'

export const LeadCertEdit = () => {
  const [showEdit, changeShowEdit] = useState(false)
  const { user } = useLeads()

  const handleChangeShow = () => changeShowEdit(!showEdit)
  // console.log('user', user)
  return (
    <div>
      <LeadHeader>
        <LeadHeaderTitle>Datos Certificado</LeadHeaderTitle>
        {!showEdit && (
          <LeadHeaderEdit onClick={handleChangeShow}>
            <IconPencil color='#010101' size='15px' />
          </LeadHeaderEdit>
        )}
      </LeadHeader>

      {!showEdit && <LeadEditInfoCert {...user} />}

      {showEdit && <LeadEditFormCert user={user} onSuccess={handleChangeShow} />}
    </div>
  )
}

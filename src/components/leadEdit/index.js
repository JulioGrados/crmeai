import { useState } from 'react'
import { IconPencil } from '../icons'
import { LeadEditInfo } from './info'
import { LeadEditForm } from './form'
import { useLeads } from '../../hooks'

import { LeadHeader, LeadHeaderTitle, LeadHeaderEdit } from './styles'

export const LeadEdit = () => {
  const [showEdit, changeShowEdit] = useState(false)
  const { user } = useLeads()

  const handleChangeShow = () => changeShowEdit(!showEdit)

  return (
    <div>
      <LeadHeader>
        <LeadHeaderTitle>Cliente</LeadHeaderTitle>
        {!showEdit && (
          <LeadHeaderEdit onClick={handleChangeShow}>
            <IconPencil color='#010101' size='15px' />
          </LeadHeaderEdit>
        )}
      </LeadHeader>

      {!showEdit && <LeadEditInfo {...user} />}

      {showEdit && <LeadEditForm user={user} onSuccess={handleChangeShow} />}
    </div>
  )
}

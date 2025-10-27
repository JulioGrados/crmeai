import Link from 'next/link'
import moment from 'moment'
import {
  Lead,
  LeadHeader,
  LeadName,
  LeadInfo,
  LeadFooter,
  LeadAlert,
  LeadBody,
  LeadFooterTime,
  LeadFooterTimeText,
  LeadFooterStatus,
  LeadFooterTimeAssessor
} from './styles'
import { IconDanger, IconGray, IconSuccess, IconTime, IconUser, IconWarning } from '../icons'

export const LeadItem = ({
  _id,
  names,
  firstName,
  lastName,
  coursesNames,
  email,
  mobile,
  statusActivity,
  startDate,
  url,
  assessor
}) => {
  if (firstName && lastName) {
    names = `${firstName} ${lastName}`
  }

  return (
    <Link href={`/${url}/[id]`} as={`/${url}/${_id}`} passHref>
      <Lead rel="noopener noreferrer">
        <LeadHeader>
          <LeadName>{names}</LeadName>
          {
            statusActivity === 'delay' ? (<IconDanger />) : statusActivity === 'now' ? (<IconWarning />) : statusActivity === 'todo' ? <IconSuccess /> : <IconGray />
          }
        </LeadHeader>
        <LeadBody>
          <LeadInfo>{coursesNames ? coursesNames.replace('Curso de ', '') : ''}</LeadInfo>
          <LeadInfo>{email}</LeadInfo>
          <LeadInfo>{mobile}</LeadInfo>
        </LeadBody>
        <LeadFooter>
          <LeadFooterTime>
            {assessor && assessor.username && <LeadFooterTimeAssessor>{assessor.username.replace(/[^A-Z]/g, '')}</LeadFooterTimeAssessor>}
            <LeadFooterTimeText>
              {moment(startDate).format('DD/MM/YYYY')}
            </LeadFooterTimeText>
          </LeadFooterTime>
          <LeadFooterStatus>
            {/* {assessor && assessor.ref && assessor.ref.names && <LeadFooterTimeAssessor>{assessor.ref.names.match(/\b(\w)/g).join('')}</LeadFooterTimeAssessor>} */}
          </LeadFooterStatus>
        </LeadFooter>
      </Lead>
    </Link>
  )
}

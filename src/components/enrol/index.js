
import { LeadHeader, LeadHeaderTitle, LeadInfoBody } from '../leadEdit/styles'
import { EnrolItem, EnrolItemContent, EnrolItemName, EnrolItemStatus, EnrolItemAgreement } from './styles'

import { IconChevron } from '../icons'

export const EnrolsList = ({ enrols }) => {
  // console.log('enrols', enrols)
  return (
    <div>
      <LeadHeader>
        <LeadHeaderTitle>Cursos matriculados</LeadHeaderTitle>
      </LeadHeader>
      <LeadInfoBody>
        <ul>
        {enrols.map((enrol, index) => (
          <EnrolItem key={index}>
            <IconChevron />
            <EnrolItemContent>
              <EnrolItemName>
                {enrol && enrol.course && enrol.course.ref ? enrol.course.ref.name : enrol.course.name}
              </EnrolItemName>
              {enrol && enrol.agreement && enrol.agreement.institution && <EnrolItemAgreement>
                ({enrol.agreement.institution})
              </EnrolItemAgreement>}
              <EnrolItemStatus>
                Estado: {enrol && enrol.isFinished ? 'Termino' : 'Llevando'}
              </EnrolItemStatus>
              {enrol && enrol.modality && <EnrolItemStatus>
                Certificado: {enrol.modality}
              </EnrolItemStatus>}
            </EnrolItemContent>
          </EnrolItem>
        ))}
        </ul>
      </LeadInfoBody>
    </div>
  )
}

import { BodyInfo, InfoLeadStyled, BodyInfoSpace } from './styles'
import { LeadEdit } from '../../leadEdit'
import { LeadEditCourses } from '../../coursesEdit'
import { SearchDNI } from '../../searchDNI'
import { Students } from '../../students'
import { Company } from '../../company'
import { LeadCertEdit } from '../../cert'
import { useDeals, useLeads } from '../../../hooks'
import { EnrolsList } from '../../enrol'
import { PaymentPaycash } from '../../paycash'

export const InfoLead = ({ company = {}, enrols }) => {
  const { current } = useLeads()
  const { deal } = useDeals()

  if (!current) {
    return null
  }

  return (
    <InfoLeadStyled>
      {current && (
        <>
          <BodyInfo>
            <LeadEdit />
          </BodyInfo>
          <BodyInfo>
            <EnrolsList enrols={enrols} />
          </BodyInfo>
          <BodyInfo>
            <Company company={company} />
          </BodyInfo>
          <BodyInfo>
            <Students />
          </BodyInfo>
          {/* <BodyInfo>
            <LeadCertEdit />
          </BodyInfo> */}
          <BodyInfo>
            <SearchDNI current={current} />
          </BodyInfo>
          {deal && deal.money && (deal.money.code === 'COP' || deal.money.code === 'MXN') && (
            <BodyInfo>
              <PaymentPaycash current={current} />
            </BodyInfo>
          )}
          <BodyInfo>
            <BodyInfoSpace></BodyInfoSpace>
          </BodyInfo>
        </>
      )}
    </InfoLeadStyled>
  )
}

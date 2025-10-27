import { Advance } from './advance'
import { Pipe, PipeBody } from './styles'
import { PipeBodyLead } from './pipeBody'
import { Spin } from '../base'

import {
  useCalls,
  useWhatsapp,
  useEmail,
  useSale,
  useTimeline,
  useCompanies,
  useReceipt,
  useEnrols,
  useCharges
} from '../../hooks'

export const PipeDemand = ({ deal = {}, user = {} }) => {
  if (!deal || !user) {
    return <Spin />
  }
  const { company } = user && deal && useCompanies()
  const { timelines } = user && deal && useTimeline(deal._id)
  const { calls } = user && deal && useCalls({ dealId: deal._id, isList: true })
  const { whatsapps } = user && deal && useWhatsapp(user._id)
  const { emails } = user && deal && useEmail(user._id)
  const { sales } = user && deal && useSale(user._id)
  const { enrols } = user && deal && useEnrols(user._id)
  const { receipts } = user && deal && useReceipt({ dealId: deal._id })
  const { charges } = user && deal && useCharges({ dealId: deal._id, isList: true })

  return <>
    { deal && user && timelines && calls && whatsapps && emails && sales && enrols &&
      <>
        <Advance user={user} deal={deal} timelines={timelines} sales={sales} calls={calls} whatsapps={whatsapps} emails={emails} company={company} receipts={receipts} />
        <PipeBody>
          <PipeBodyLead timelines={timelines} calls={calls} whatsapps={whatsapps} emails={emails} sales={sales} deal={deal} company={company} receipts={receipts} enrols={enrols} charges={charges} />
        </PipeBody>
      </>
    }
  </>
}

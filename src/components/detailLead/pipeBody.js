import { PipeMenu } from './menu'
import { InfoLead } from './info'
import { Events } from './events'
import { useState } from 'react'

import { PipeBodyEvents } from './styles'
export const PipeBodyLead = ({ timelines, calls, whatsapps, emails, sales, deal, company, receipts, enrols, charges }) => {
  const [isBodyEventDialog, setBodyEventDialog] = useState(false)

  return (
    <>
      {deal && calls && whatsapps && emails && sales && timelines && receipts && charges && (
        <>
          <PipeBodyEvents isBodyEventDialog={isBodyEventDialog}>
            <PipeMenu dialog={value => setBodyEventDialog(value)} />
            <Events
              deal={deal}
              calls={calls}
              whatsapps={whatsapps}
              emails={emails}
              sales={sales}
              timelines={timelines}
              receipts={receipts}
              charges={charges}
            />
          </PipeBodyEvents>
          <InfoLead enrols={enrols} company={company} />
        </>
      )}
    </>
  )
}

import { Advance } from './advance'
import { Pipe, PipeBody } from './styles'
import { useLeads, useDeals } from '../../hooks'
import { PipeBodyLead } from './pipeBody'
import { PipeDemand } from './pipeDemand'
export const PipeBodyUserLead = () => {
  const { user } = useLeads()
  const { deal } = useDeals()
  // debugger
  if (!user || !deal) {
    return null
  }

  return <>{user && deal &&
    <PipeDemand user={user} deal={deal} />
  }
  </>
}

import { EventInfoHeaderState } from './styles'
import { useCalls, useDeals, useLeads } from '../../../hooks'
import { OpenEdit } from './openEdit'
import { IconComplete } from '../../icons'

export const ChangeState = ({ event }) => {
  const { deal } = useDeals()
  // const { setStatusModal } = useCalls({ dealId: deal._id })

  if (event.type === 'call') {
    return (
      <OpenEdit event={event} disabled={deal.status !== 'Abierto'}>
        {event.isCompleted
          ? (
            <IconComplete />
            )
          : (
            <EventInfoHeaderState isCompleted={event.isCompleted} />
            )
        }
      </OpenEdit>
    )
  } else {
    return (
      <OpenEdit event={event} disabled={deal.status !== 'Abierto'}>
        {event.isCompleted
          ? (
            <IconComplete />
            )
          : (
            <EventInfoHeaderState isCompleted={event.isCompleted} />
            )
        }
      </OpenEdit>
    )
  }
}

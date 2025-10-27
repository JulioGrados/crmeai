import { EventInfo } from './info'
import { EventTimeline } from './timeline'
import { EventType } from './type'
import { EventItemStyled } from './styles'
import { IconCall, IconEnvelope, IconWhatsapp, IconVoucher, IconOutgoing, IconIncoming, IconSale, IconDolar } from '../../icons'
import { useRouter } from 'next/router'

export const EventItem = ({ event }) => {
  const router = useRouter()
  const { referencia } = router.query
  const isActive = referencia === event._id && !event.isCompleted
  event.isActive = isActive
  return (
    <EventItemStyled>
      <EventType icon={getIcon(event.type, event.service, event.direction)} />
      {event.type === 'timeline'
        ? (
        <EventTimeline {...event} />
          )
        : (
        <EventInfo {...event} />
          )}
    </EventItemStyled>
  )
}

const getIcon = (type, service = false, direction = '') => {
  switch (type) {
    case 'call':
      return service ? direction === 'OUT' ? <IconOutgoing /> : direction === 'IN' && <IconIncoming /> : <IconCall />
    case 'email':
      return <IconEnvelope />
    case 'whatsApp':
      return <IconWhatsapp size='12px' />
    case 'sale':
      return <IconSale size='12px' color='#010101' />
    case 'receipt':
      return <IconVoucher size='12px' color='#010101' />
    case 'charge':
      return <IconDolar />
    default:
      return null
  }
}

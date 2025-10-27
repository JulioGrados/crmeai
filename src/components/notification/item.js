import { useNotifications } from '../../hooks'
import { IconCall } from '../icons'
import { useRouter } from 'next/router'
import {
  NotificationItemStyled,
  NotificationItemContent,
  NotificationItemTitle,
  NotificationItemText,
  NotificationItemType
} from './styles'

export const NotificationItem = ({
  title,
  content,
  type,
  deal,
  typeRef,
  toggle,
  viewed,
  _id
}) => {
  const router = useRouter()
  const Icon = getIcon(type)

  const { update } = useNotifications()

  const handleRedirect = () => {
    const id = deal
    let asUrl = `/tratos/${id}`
    if (type && typeRef) {
      asUrl = `${asUrl}?referencia=${typeRef}`
    }
    if (viewed === false) {
      update(_id, { viewed: true })
    }

    toggle === 'noti' && toggle('')
    router.push(`/tratos/[id]?referencia=${typeRef}`, asUrl)
  }

  return (
    <NotificationItemStyled onClick={handleRedirect} viewed={viewed}>
      <NotificationItemContent>
        <NotificationItemTitle>{title}</NotificationItemTitle>
        <NotificationItemText>{content}</NotificationItemText>
      </NotificationItemContent>
      <NotificationItemType>{Icon}</NotificationItemType>
    </NotificationItemStyled>
  )
}

const getIcon = type => {
  switch (type) {
    case 'Llamada':
      return <IconCall />
    default:
      return <IconCall />
  }
}

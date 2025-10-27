import { useRouter } from 'next/router'
import { IconClose, IconIncoming, IconPaycash, Incoming } from '../icons'
import {
  PopBox,
  BoxCircle1,
  BoxCircle2,
  PopDiv,
  PopTitle,
  PopItem,
  PopItemName,
  PopItemText,
  PopClose,
  PopContent
} from './styles'

export const PopUpCharge = ({ deal, onSuccess, exist }) => {
  const router = useRouter()
  const handlePopPup = (event) => {
    const value = event.target.dataset.id
    router.push(`/tratos/${value}`)
    onSuccess('')
  }

  const handleCancel = () => {
    onSuccess('')
  }
  return (
    <PopContent type='charge'>
      <PopBox onClick={handlePopPup} data-id={deal.ref}>
        <BoxCircle1 data-id={deal.ref} type='charge'>
          <BoxCircle2 data-id={deal.ref} type='charge'>
            <IconPaycash id={deal.ref} />
          </BoxCircle2>
        </BoxCircle1>
        <PopDiv data-id={deal.ref}>
          <PopTitle data-id={deal.ref}>Pago de {deal && deal.amount && deal.amount + deal.money}</PopTitle>
          <PopItem data-id={deal.ref}>
            <PopItemName data-id={deal.ref}>Cliente:</PopItemName>
            <PopItemText data-id={deal.ref}>{deal && deal.client && deal.client.firstName && deal.client.lastName && deal.client.firstName + ' ' + deal.client.lastName}</PopItemText>
          </PopItem>
          <PopItem data-id={deal.ref}>
            <PopItemName data-id={deal.ref}>Celular:</PopItemName>
            <PopItemText data-id={deal.ref}>{deal && deal.client && deal.client.mobile && deal.client.mobileCode + '' + deal.client.mobile }</PopItemText>
          </PopItem>
          <PopItem data-id={deal.ref}>
            <PopItemName data-id={deal.ref}>Asesor:</PopItemName>
            <PopItemText data-id={deal.ref}>{deal && deal.assessor && deal.assessor.username }</PopItemText>
          </PopItem>
        </PopDiv>
      </PopBox>
      <PopClose onClick={handleCancel}>
        <IconClose size={'12px'} />
      </PopClose>
    </PopContent>
  )
}

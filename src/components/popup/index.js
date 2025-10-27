import { useRouter } from 'next/router'
import { IconClose, IconIncoming, Incoming } from '../icons'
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

export const PopUp = ({ deal, onSuccess, exist }) => {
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
    <PopContent>
      {exist
        ? (
          <PopBox onClick={handlePopPup} data-id={deal._id}>
            <BoxCircle1 data-id={deal._id}>
              <BoxCircle2 data-id={deal._id}>
                <Incoming id={deal._id} />
              </BoxCircle2>
            </BoxCircle1>
            <PopDiv data-id={deal._id}>
              <PopTitle data-id={deal._id}>{deal && deal.client && deal.client.firstName && deal.client.lastName && deal.client.firstName + ' ' + deal.client.lastName}</PopTitle>
              <PopItem data-id={deal._id}>
                <PopItemName data-id={deal._id}>Celular:</PopItemName>
                <PopItemText data-id={deal._id}>{deal && deal.client && deal.client.mobile && deal.client.mobileCode + '' + deal.client.mobile }</PopItemText>
              </PopItem>
              <PopItem data-id={deal._id}>
                <PopItemName data-id={deal._id}>Estado:</PopItemName>
                <PopItemText data-id={deal._id}>{deal && deal.status && deal.status }</PopItemText>
              </PopItem>
              <PopItem data-id={deal._id}>
                <PopItemName data-id={deal._id}>Asesor:</PopItemName>
                <PopItemText data-id={deal._id}>{deal && deal.assessor && deal.assessor.username }</PopItemText>
              </PopItem>
            </PopDiv>
          </PopBox>
          )
        : (
          <PopBox>
            <BoxCircle1>
              <BoxCircle2>
                <Incoming />
              </BoxCircle2>
            </BoxCircle1>
            <PopDiv>
              <PopTitle>{deal && deal.calling && deal.calling}</PopTitle>
            </PopDiv>
          </PopBox>
          )
      }
      <PopClose onClick={handleCancel}>
        <IconClose size={'12px'} />
      </PopClose>
    </PopContent>
  )
}

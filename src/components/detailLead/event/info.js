import moment from 'moment'
import { IconArrow, IconUser, IconCallCenter } from '../../icons'
import { getNewActivityState } from 'utils/functions/call'

import {
  EventInfoItem,
  EventInfoBox,
  EventInfoBody,
  EventInfoHeader,
  EventInfoHeaderName,
  EventInfoBodyDate,
  EventInfoBodyUser,
  EventInfoBodyUserName,
  EventInfoBodyHour,
  EventInfoBodyAssesor,
  EventInfoItemNote,
  EventInfoContent,
  EventInfoContentRpta,
  EventInfoContentPart,
  EventInfoContentTime,
  EventInfoContentCall,
  EventInfoBodyAssesorDiv,
  EventInfoBodyAssesorDivName,
  EventInfoList,
  EventInfoListItem
} from './styles'

import { ChangeState } from './changeState'
import { OpenEdit } from './openEdit'
import { CallModalDispatch } from '../../call/CallModalDispatch'
import { ChargeModalDispatch } from '../../charge/ChargeModalDispatch'
import { orderBy } from 'lodash'

export const EventInfo = event => {
  const {
    name,
    templateName,
    note,
    hour,
    assignedName,
    createdAt,
    fullDate,
    isActive,
    orders,
    date
  } = event
  // console.log('event', event)
  const state = event && event.isCompleted
  const eventName = name || templateName
  const eventDate = fullDate
    ? (event.type === 'call')
        ? moment(date)
          .utc()
          .format('DD/MM/YYYY')
        : moment(fullDate)
          .utc()
          .format('DD/MM/YYYY')
    : moment(createdAt)
      .utc()
      .format('DD/MM/YYYY')

  const eventHour = fullDate
    ? moment(fullDate).format('HH:mm')
    : hour || moment(createdAt).format('HH:mm')

  return (
    <EventInfoItem>
      <EventInfoBox active={isActive}>
        <EventInfoHeader>
          <ChangeState event={event} />
          <OpenEdit event={event}>
            <EventInfoHeaderName>{eventName}</EventInfoHeaderName>
          </OpenEdit>
        </EventInfoHeader>
        {event.type === 'sale' && orders &&
          <EventInfoList>
            {orders.map(order => (
              <EventInfoListItem>
                Orden {order.quotaNumber} - {order.course && order.course.name} - {order.money && order.money.symbol} {order.amount} {order.money && order.money.code} - {order.status}
              </EventInfoListItem>
            ))}
          </EventInfoList>
        }
        {event.type === 'call' && event.service && (
          <EventInfoContent>
            <EventInfoContentRpta>{event.status}</EventInfoContentRpta>
            <EventInfoContentPart>-</EventInfoContentPart>
            <EventInfoContentTime>{event.billseconds} segundos</EventInfoContentTime>
            <EventInfoContentPart>-</EventInfoContentPart>
            <EventInfoContentCall>{event.calling} <IconArrow /> {event.called}</EventInfoContentCall>
          </EventInfoContent>
        )}
        <EventInfoBody>
          <EventInfoBodyDate state={state}>{eventDate}</EventInfoBodyDate>
          <EventInfoBodyHour state={state}>{eventHour}</EventInfoBodyHour>
          -
          <EventInfoBodyAssesor>
            <EventInfoBodyAssesorDiv>
              {assignedName ? <IconCallCenter /> : ''}
              <EventInfoBodyAssesorDivName>
                {assignedName && ` ${assignedName}`}
              </EventInfoBodyAssesorDivName>
            </EventInfoBodyAssesorDiv>
            <EventInfoBodyAssesorDiv>
              {event.linked && event.linked.names && (<>  <IconUser size='11px' color='#404346' />  <EventInfoBodyAssesorDivName>{event.linked.names}</EventInfoBodyAssesorDivName></>)}
            </EventInfoBodyAssesorDiv>
          </EventInfoBodyAssesor>
        </EventInfoBody>
        <CallModalDispatch />
        <ChargeModalDispatch />
      </EventInfoBox>
      {note && <EventInfoItemNote>{note}</EventInfoItemNote>}
    </EventInfoItem>
  )
}

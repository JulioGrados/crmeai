import moment from 'moment'
import { IconUser, IconCallCenter } from '../../icons'
import { getNewActivityState } from 'utils/functions/call'

import {
  EventInfoBody,
  EventInfoHeader,
  EventInfoHeaderNameLog,
  EventInfoBodyDate,
  EventInfoBodyUser,
  EventInfoBodyUserName,
  EventInfoBodyHour,
  EventInfoBodyAssesor,
  EventInfoLog,
  EventInfoBodyAssesorDiv,
  EventInfoBodyAssesorDivName
} from './styles'

export const EventTimeline = event => {
  const { name, hour, assignedName, linkedName, createdAt, fullDate } = event
  const state = getNewActivityState(event)
  const eventDate = fullDate
    ? moment(fullDate)
      .subtract('5', 'h')
      .format('LL')
    : moment(createdAt)
      .subtract('5', 'h')
      .format('LL')
  const eventHour = hour || moment(fullDate).format('HH:mm')
  // console.log('event', event)

  return (
    <EventInfoLog>
      <EventInfoHeader timeline>
        <EventInfoHeaderNameLog>{name}</EventInfoHeaderNameLog>
      </EventInfoHeader>
      <EventInfoBody>
        <EventInfoBodyDate state={state}>{eventDate}</EventInfoBodyDate>
        <EventInfoBodyHour state={state}>{eventHour}</EventInfoBodyHour>
        <EventInfoBodyAssesor>
          {assignedName && (
            <EventInfoBodyAssesorDiv>
              <IconCallCenter />
              <EventInfoBodyAssesorDivName>
                {assignedName}
              </EventInfoBodyAssesorDivName>
            </EventInfoBodyAssesorDiv>
          )}
          {linkedName && (
            <EventInfoBodyAssesorDiv>
              <EventInfoBodyUser>
                <IconUser size='11px' color='#404346' />
                <EventInfoBodyAssesorDivName>{linkedName}</EventInfoBodyAssesorDivName>
              </EventInfoBodyUser>
            </EventInfoBodyAssesorDiv>
          )}
        </EventInfoBodyAssesor>
      </EventInfoBody>
    </EventInfoLog>
  )
}

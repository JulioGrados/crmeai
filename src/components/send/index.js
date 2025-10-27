import moment from 'moment'
import { useSends, useSession } from '../../hooks'
import { Box } from '../base/box'

import {
  SendTitle,
  SendBody,
  SendItem,
  SendTo,
  SendSubject,
  SendContent,
  SendSect,
  SendName
} from './styles'

export const SendList = () => {
  const { loggedUser } = useSession()
  const { sends } = useSends({ username: loggedUser && loggedUser.username })
  console.log('list', sends)
  return (
    <>
      <SendTitle>Lista de envios</SendTitle>
      <SendBody>
        {sends && sends.map(item => (
          <SendItem>
            <Box>
              <SendSect>
                <SendName>Fecha y hora:</SendName>
                <SendTo>
                  {moment(item.date).format('DD/MM/YYYY') + ' - ' + moment(item.date).format('HH:mm')}
                </SendTo>
              </SendSect>
              <SendSect>
                <SendName>To:</SendName>
                <SendTo>
                  {item.to}
                </SendTo>
              </SendSect>
              <SendSect>
                <SendName>Subject:</SendName>
                <SendTo>
                  {item.subject}
                </SendTo>
              </SendSect>
            </Box>
            </SendItem>
        ))}
      </SendBody>
    </>
  )
}

import { isLoggedUser } from 'utils/functions/auth'

import { useNotifications } from '../../hooks'
import { NotificationItem } from '../../components/notification/item'

import { Header, HeadPage } from '../../components'
import { Section, Container } from '../../components/base'

import {
  Notifications,
  NotificationTitle,
  NotificationItems
} from '../../components/notification/styles'

const NotificationsPage = () => {
  const { list } = useNotifications()
  return (
    <>
      <HeadPage />
      <Header />
      <Section>
        <Container>
          <Notifications>
            <NotificationTitle isPage>Notificaciones</NotificationTitle>
            <NotificationItems isPage>
              {list.map(item => (
                <NotificationItem key={item._id} {...item} />
              ))}
            </NotificationItems>
          </Notifications>
        </Container>
      </Section>
    </>
  )
}

NotificationsPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default NotificationsPage

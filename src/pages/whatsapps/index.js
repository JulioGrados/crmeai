import { isLoggedUser } from 'utils/functions/auth'

import { Whatsapps, Header, HeadPage, Aside } from '../../components'
import { Section, Container, Body, Main } from '../../components/base'

const WhatsappsPage = () => {
  return (
    <>
      <HeadPage title='WhatsApp' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="WhatsApp" />
          <Section>
            <Container>
              <Whatsapps />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

WhatsappsPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default WhatsappsPage

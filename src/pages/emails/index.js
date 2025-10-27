import { isLoggedUser } from 'utils/functions/auth'

import { Emails, Header, HeadPage, Aside } from '../../components'
import { Section, Container, Body, Main } from '../../components/base'

const EmailsPage = () => {
  return (
    <>
      <HeadPage title='Emails' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Emails" />
          <Section>
            <Container>
              <Emails />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

EmailsPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default EmailsPage

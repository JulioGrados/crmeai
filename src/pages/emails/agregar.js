import { isLoggedUser } from 'utils/functions/auth'

import { Header, HeadPage, Aside } from '../../components'
import { TemplateAdd } from '../../containers'
import { Section, Container, Body, Main } from '../../components/base'

const EmailAdd = () => {
  return (
    <>
      <HeadPage title='Agregar Email' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Emails" />
          <Section>
            <Container>
              <TemplateAdd type='Email' />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

EmailAdd.getInitialProps = async ctx => isLoggedUser(ctx)

export default EmailAdd

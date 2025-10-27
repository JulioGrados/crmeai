import { isLoggedUser } from 'utils/functions/auth'

import { Header, HeadPage, Aside } from '../../components'
import { TemplateAdd } from '../../containers'
import { Section, Container, Body, Main } from '../../components/base'

const WhatsappAdd = () => {
  return (
    <>
      <HeadPage title='Agregar Whatsapp' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Whatsapp" />
          <Section>
            <Container>
              <TemplateAdd type='WhatsApp' />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

WhatsappAdd.getInitialProps = async ctx => isLoggedUser(ctx)

export default WhatsappAdd

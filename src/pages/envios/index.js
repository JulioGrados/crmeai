import { isLoggedUser } from 'utils/functions/auth'

import { Header, HeadPage } from '../../components'
import { Section, Container } from '../../components/base'
import { SendList } from '../../components/send'

const EnviosPage = () => {
  return (
    <>
      <HeadPage title='Envios' />
      <Header isPipe />
      <Section>
        <Container>
          <SendList />
        </Container>
      </Section>
    </>
  )
}

EnviosPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default EnviosPage

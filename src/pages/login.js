import { redirect } from 'utils/functions/redirect'
import { Login, HeaderLogin, HeadPage } from '../components'
import { Section, Container } from '../components/base'

const LoginPage = () => (
  <>
    <HeadPage title='Login' />
    <HeaderLogin />
    <Section>
      <Container>
        <Login />
      </Container>
    </Section>
  </>
)

LoginPage.getInitialProps = ctx => {
  if (ctx.jwt) {
    redirect({ ctx, location: '/' })
    return {}
  }
  return {}
}

export default LoginPage

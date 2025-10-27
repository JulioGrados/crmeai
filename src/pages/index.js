import { isLoggedUser } from 'utils/functions/auth'

import { Home, Header, HeadPage, Aside } from '../components'

import { Body, Main } from '../components/base'

const HomePage = () => {
  return (
    <>
      <HeadPage title='Home' />
      <Body>
        <Aside />
        <Main>
          <Header name="Pipes" />
          <Home />
        </Main>
      </Body>
    </>
  )
}
HomePage.getInitialProps = async ctx => {
  return isLoggedUser(ctx)
}
export default HomePage

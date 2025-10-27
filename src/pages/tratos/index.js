import { isLoggedUser } from 'utils/functions/auth'

import { Sales, Header, HeadPage, Aside } from '../../components'
import { Body, Main } from '../../components/base'
import { useDeals } from '../../hooks'

const SalesPage = () => {
  useDeals({ isList: true, isSocket: true })
  return (
    <>
      <HeadPage title='Tratos' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Tratos" add/>
          <Sales />
        </Main>
      </Body>
    </>
  )
}

SalesPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default SalesPage

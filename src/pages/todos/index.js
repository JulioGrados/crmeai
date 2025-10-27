import { isLoggedUser } from 'utils/functions/auth'

import { Todo, Header, HeadPage, Aside } from '../../components'
import { Body, Main } from '../../components/base'
import { useDeals } from '../../hooks'

const SalesPage = () => {
  // useDeals({ todo: true })
  return (
    <>
      <HeadPage title='Tratos' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Todos" add/>
          <Todo />
        </Main>
      </Body>
    </>
  )
}

SalesPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default SalesPage

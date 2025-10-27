import { isLoggedUser } from 'utils/functions/auth'

import { Accounting, Header, HeadPage, Aside } from '../../components'
import { Body, Main } from '../../components/base'
import { useAccounting } from '../../hooks'

const AccountingPage = () => {
  useAccounting({ isList: true, isSocket: true })
  return (
    <>
      <HeadPage title='Contabilidad' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Contabilidad" />
          <Accounting />
        </Main>
      </Body>
    </>
  )
}

AccountingPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default AccountingPage

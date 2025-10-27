import { isLoggedUser } from 'utils/functions/auth'

import { Sales, Header } from '../../components'

const SalesPage = () => {
  return (
    <>
      <Header isPipe={true} />
      <Sales />
    </>
  )
}

SalesPage.getInitialProps = async ctx => await isLoggedUser(ctx)

export default SalesPage

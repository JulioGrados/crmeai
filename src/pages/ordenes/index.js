import { useState } from 'react'
import { isLoggedUser } from 'utils/functions/auth'

import { Orders, Header, HeadPage, Aside } from '../../components'
import { Section, Container, Body, Main } from '../../components/base'

const OrdersPage = () => {
  const [orders, setOrders] = useState([])
  return (
    <>
      <HeadPage title='Ordenes' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Ordenes" handleVoucher={setOrders}/>
          <Section>
            <Container>
              <Orders values={orders} />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

OrdersPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default OrdersPage

import { useState } from 'react'
import { isLoggedUser } from 'utils/functions/auth'

import { Vouchers, Header, HeadPage, Aside } from '../../components'
import { Section, Container, Body, Main } from '../../components/base'

const VouchersPage = () => {
  const [voucher, setVouchers] = useState([])
  return (
    <>
      <HeadPage title='Voucher' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe name="Voucher" handleVoucher={setVouchers}/>
          <Section>
            <Container>
              <Vouchers values={voucher} />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

VouchersPage.getInitialProps = async ctx => isLoggedUser(ctx)

export default VouchersPage

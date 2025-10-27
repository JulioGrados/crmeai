import { isLoggedUser } from 'utils/functions/auth'

import { Header, DetailLead, HeadPage, Aside } from '../../components'
import { Body, Main } from '../../components/base'

import { detailDeal } from 'utils/api/deals'
import { payloadToData } from 'utils/functions/deal'
import { useAccounting, useLeads } from '../../hooks'
import { useEffect } from 'react'

const DetailAccountingPage = ({ content, value = '' }) => {
  const { deal, setCurrent } = useAccounting({ isList: true, isSocket: true })
  const leads = useLeads()

  useEffect(() => {
    if (content && deal && content._id.toString() === deal._id.toString()) {
      // console.log('deal', deal)
      leads.setCurrent(deal.client)
      setCurrent(deal)
    } else {
      // console.log('content', content)
      content && leads.setCurrent(content.client)
      content && setCurrent(content)
    }
  }, [deal])

  return (
    <>
      <HeadPage title='Contabilidad' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe value={value} name="Contabilidad" />
          {content && <DetailLead deal={content} />}
        </Main>
      </Body>
    </>
  )
}

DetailAccountingPage.getInitialProps = async ctx => {
  const { jwt } = await isLoggedUser(ctx)
  const { id, value } = ctx.query
  const data = await detailDeal(
    id,
    {
      populate: [
        'students.student.ref',
        'students.courses.ref',
        'client'
      ]
    },
    jwt
  )
  if (data.success) {
    return { content: payloadToData(data), value }
  }

  return { value }
}

export default DetailAccountingPage

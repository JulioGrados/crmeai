import { isLoggedUser } from 'utils/functions/auth'

import { Header, DetailLead, HeadPage, Aside } from '../../components'

import { detailDeal } from 'utils/api/deals'
import { payloadToData } from 'utils/functions/deal'
import { useDeals, useLeads } from '../../hooks'
import { useEffect } from 'react'

import { Body, Main } from '../../components/base'

const DetailSalePage = ({ content, value = '' }) => {
  const { deal, setCurrent } = useDeals({ isList: true, isSocket: true })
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
      <HeadPage title='Tratos' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe value={value} name="Tratos" />
          {content && <DetailLead deal={content} />}
        </Main>
      </Body>
    </>
  )
}

DetailSalePage.getInitialProps = async ctx => {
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
  if (data && data.success) {
    return { content: payloadToData(data), value }
  }

  return { value }
}

export default DetailSalePage

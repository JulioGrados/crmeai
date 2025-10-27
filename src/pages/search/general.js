import { isLoggedUser, isLoggedRole } from 'utils/functions/auth'
import { ListGeneralSearch, Header, HeadPage, Aside } from '../../components'
import { Section, Container, Main, Body } from '../../components/base'
import { searchDeals } from 'utils/api/deals'
import { listUsers } from 'utils/api/users'

const SearchResultPage = ({ firstNameLead, lastNameLead, emailLead, mobileLead, firstNameUser, lastNameUser, emailUser, mobileUser, leads = [], users = [] }) => {
  return (
    <>
      <HeadPage title='Búsqueda General' />
      <Body>
        <Aside />
        <Main>
          <Header isPipe value={'filter'} name="Busqueda" />
          <Section>
            <Container>
              <ListGeneralSearch
                firstNameLead={firstNameLead}
                lastNameLead={lastNameLead}
                emailLead={emailLead}
                mobileLead={mobileLead}
                firstNameUser={firstNameUser}
                lastNameUser={lastNameUser}
                emailUser={emailUser}
                mobileUser={mobileUser}
                leads={leads}
                users={users}
                disabled={false}
              />
            </Container>
          </Section>
        </Main>
      </Body>
    </>
  )
}

SearchResultPage.getInitialProps = async ctx => {
  const { jwt } = await isLoggedUser(ctx)
  const queryLead = []
  const queryUser = {}
  const { firstNameLead, lastNameLead, emailLead, mobileLead, firstNameUser, lastNameUser, emailUser, mobileUser } = ctx.query
  if (firstNameLead) { queryLead.push({ 'client.firstName': { $regex: firstNameLead, $options: 'i' } }) }
  if (lastNameLead) { queryLead.push({ 'client.lastName': { $regex: lastNameLead, $options: 'i' } }) }
  if (emailLead) { queryLead.push({ 'client.email': { $regex: emailLead, $options: 'i' } }) }
  if (mobileLead) {
    queryLead.push({ 'client.mobile': parseInt(mobileLead) })
    queryLead.push({ 'client.extras': { $elemMatch: { value: mobileLead, type: 'mobile' } } })
  }

  if (firstNameUser) { queryUser.firstName = { $regex: firstNameUser, $options: 'i' } }
  if (lastNameUser) { queryUser.lastName = { $regex: lastNameUser, $options: 'i' } }
  if (emailUser) { queryUser.email = { $regex: emailUser, $options: 'i' } }
  if (mobileUser) { queryUser.mobile = mobileUser }
  // let filter
  // if (value.substring(0, 3) === ' 51') {
  //   const str = value.replace(/\s/g, '')
  //   filter = str.substring(2, str.length)
  // } else {
  //   filter = value
  // }
  // const { roles } = await isLoggedRole(ctx)
  let leads = []
  if (firstNameLead || lastNameLead || emailLead || mobileLead) {
    leads = await searchDeals(
      {
        aggregate:
        {
          aggregate: [
            {
              $lookup: { from: 'users', localField: 'client', foreignField: '_id', as: 'client' }
            },
            {
              $unwind: '$client'
            },
            {
              $match: { $or: queryLead }
            }
          ]
        },
        sort: 'startDate'
      },
      jwt
    )
  }

  let users = []
  if (firstNameUser || lastNameUser || emailUser || mobileUser) {
    users = await listUsers({ query: queryUser }, jwt)
  }

  if ((firstNameLead || lastNameLead || emailLead || mobileLead || firstNameUser || lastNameUser || emailUser || mobileUser) && (leads || users)) {
    return { firstNameLead, lastNameLead, emailLead, mobileLead, firstNameUser, lastNameUser, emailUser, mobileUser, leads, users }
  }

  return {}
}

export default SearchResultPage

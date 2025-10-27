import { useRouter } from 'next/router'
import {
  LeadsList,
  LeadsListDiv,
  LeadItem,
  LeadItemNames,
  LeadItemDates,
  LeadItemDatesItem,
  LeadsPlus
} from './styles'

export const ListSearchLead = ({ deals, value, clearValue }) => {
  const router = useRouter()
  const handleRedirect = event => {
    router.push(`/tratos/${event.target.dataset.id}?value=${value}`)
    clearValue()
  }
  const handleSearch = event => {
    router.push(`/busqueda?value=${value}`)
    clearValue()
  }
  return (
    <>
      {deals.length > 0 && (
        <LeadsList>
          {deals.map(item => (
            <LeadsListDiv key={item._id} onClick={handleRedirect} data-id={item._id}>
              <LeadItem key={item._id} data-id={item._id}>
                <LeadItemNames data-id={item._id}>{item.names}</LeadItemNames>
                <LeadItemDates data-id={item._id}>
                  <LeadItemDatesItem data-id={item._id}>
                    {item.mobile} {' - '} {item.email}
                  </LeadItemDatesItem>
                </LeadItemDates>
              </LeadItem>
            </LeadsListDiv>
          ))}
          {deals.length > 4 && (
            <LeadsPlus onClick={handleSearch}>Ver resultados para: {value}</LeadsPlus>
          )}
        </LeadsList>
      )}
    </>
  )
}

import moment from 'moment'
import {
  ItemSearcStyled,
  ItemsSearchNames,
  ItemsSearchDatesText,
  ItemsSearchInfo,
  ItemsSearchInfoItem,
  ItemsSearchInfoItemName,
  ItemsSearchInfoItemText,
  ItemsSearchInfoExtra
} from './styles'
import Link from 'next/link'
export const ItemSearch = ({ idx, lead, general = false }) => {
  return (
    <div key={idx}>
      {
        general
          ? (
          <Link href={`/tratos/${lead._id}`}>
            <ItemSearcStyled>
              <ItemsSearchNames>{lead.client && lead.client.names}</ItemsSearchNames>
              <ItemsSearchInfo>
                {
                  lead.client && (
                    <>
                      <ItemsSearchInfoItem>
                        <ItemsSearchInfoItemName>Celular:</ItemsSearchInfoItemName>
                        <ItemsSearchInfoItemText>{lead.client.mobile}</ItemsSearchInfoItemText>
                      </ItemsSearchInfoItem>
                      <ItemsSearchInfoItem>
                        <ItemsSearchInfoItemName>Email:</ItemsSearchInfoItemName>
                        <ItemsSearchInfoItemText>{lead.client.email}</ItemsSearchInfoItemText>
                      </ItemsSearchInfoItem>
                    </>
                  )
                }
              </ItemsSearchInfo>
              <ItemsSearchInfo>
                <ItemsSearchInfoItem>
                  <ItemsSearchInfoItemName>Fecha inicial:</ItemsSearchInfoItemName>
                  <ItemsSearchInfoItemText>{moment(lead.createdAt).format('DD/MM/YYYY')}</ItemsSearchInfoItemText>
                </ItemsSearchInfoItem>
                {
                  lead.progress && lead.progress.name && (
                    <ItemsSearchInfoItem>
                      <ItemsSearchInfoItemName>Etapa:</ItemsSearchInfoItemName>
                      <ItemsSearchInfoItemText>{lead.progress.name}</ItemsSearchInfoItemText>
                    </ItemsSearchInfoItem>
                  )
                }
                {
                  lead.assessor && (
                    <ItemsSearchInfoItem>
                      <ItemsSearchInfoItemName>Asesor:</ItemsSearchInfoItemName>
                      <ItemsSearchInfoItemText>{lead.assessor.username}</ItemsSearchInfoItemText>
                    </ItemsSearchInfoItem>
                  )
                }
              </ItemsSearchInfo>
              {
                lead.students.map((element, index) => (
                  element.student && element.student.names && (
                    <ItemsSearchInfoExtra key={index}>
                      <ItemsSearchInfoItem>
                        <ItemsSearchInfoItemName>Estudiante { index + 1 }: {element.student.names ? element.student.names : ''} </ItemsSearchInfoItemName>
                      </ItemsSearchInfoItem>
                      {
                        element.courses.map((item, idx) => (
                          <ItemsSearchInfoItem key={idx}>
                            <ItemsSearchInfoItemText>{item.name}</ItemsSearchInfoItemText>
                          </ItemsSearchInfoItem>
                        ))
                      }
                    </ItemsSearchInfoExtra>
                  )
                ))
              }
            </ItemSearcStyled>
          </Link>
            )
          : (
          <Link href={`/tratos/${lead._id}`}>
            <ItemSearcStyled>
              <ItemsSearchNames>{lead.client && lead.client.names}</ItemsSearchNames>
              <ItemsSearchDatesText>
                {lead.client && lead.client.mobile + ' - ' + lead.client.email}
              </ItemsSearchDatesText>
            </ItemSearcStyled>
          </Link>
            )
      }
    </div>
  )
}

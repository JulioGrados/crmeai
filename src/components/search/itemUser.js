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
export const ItemSearchUser = ({ idx, user, general = false }) => {
  return (
    <div key={idx}>
      <ItemSearcStyled>
        <ItemsSearchNames>{user.firstName + ' ' + user.lastName}</ItemsSearchNames>
        <ItemsSearchInfo>
          <ItemsSearchInfoItem>
            <ItemsSearchInfoItemName>Celular:</ItemsSearchInfoItemName>
            <ItemsSearchInfoItemText>{user.mobile}</ItemsSearchInfoItemText>
          </ItemsSearchInfoItem>
          <ItemsSearchInfoItem>
            <ItemsSearchInfoItemName>Email:</ItemsSearchInfoItemName>
            <ItemsSearchInfoItemText>{user.email}</ItemsSearchInfoItemText>
          </ItemsSearchInfoItem>
          <ItemsSearchInfoItem>
            <ItemsSearchInfoItemName>DNI:</ItemsSearchInfoItemName>
            <ItemsSearchInfoItemText>{user.dni}</ItemsSearchInfoItemText>
          </ItemsSearchInfoItem>
        </ItemsSearchInfo>
      </ItemSearcStyled>
    </div>
  )
}

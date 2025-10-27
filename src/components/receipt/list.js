import moment from 'moment'
import { IconCallCenter } from '../icons'
import {
  useSession,
  useLeads,
  useSale
} from '../../hooks'
import { Alert, Spin } from '../base'

import {
  ReceiptBody,
  SaleList,
  SaleItem,
  SaleItemName,
  SaleItemBody,
  SaleItemDate,
  SaleItemAssessor,
  SaleItemAssessorName
} from './styles'

export const List = ({ sales, handleSale }) => {
  return (
    <>
      <ReceiptBody>
        <SaleList>
          {
            sales.map((sale, idx) => (
              <SaleItem onClick={() => handleSale(idx)} key={idx}>
                <SaleItemName>{sale.name}</SaleItemName>
                <SaleItemBody>
                  <SaleItemDate>{moment(sale.createdAt).format('YYYY/MM/DD')}</SaleItemDate>
                  <SaleItemAssessor>
                    <IconCallCenter />
                    <SaleItemAssessorName>{sale.assignedName}</SaleItemAssessorName>
                  </SaleItemAssessor>
                </SaleItemBody>
              </SaleItem>
            ))
          }
        </SaleList>
      </ReceiptBody>
    </>
  )
}

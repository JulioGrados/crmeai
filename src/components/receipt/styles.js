import styled from 'styled-components'

import { Button, Input } from '../base'

export const ModalEvent = styled.div`
  width: ${props => (props.menu ? '25%' : 'auto')};
  cursor: pointer;
  transform-origin: left;
  :hover {
    text-decoration: underline;
  }
`

export const ReceiptBody = styled.div`
  padding: 20px;
`

export const ReceiptAdd = styled(Button)`
  width: auto;
  padding: 0px 20px;
  text-transform: capitalize;
  font-size: 14px;
  font-weight: 500;
  background-color: #0077E2;
  height: 36px;
  font-family: 'Montserrat', sans-serif;
  color: #fff;
  font-size: 13px;
  border-radius: 2px;
  :hover {
    background-color: #02549E;
    color: #fff;
  }
`

export const ReceiptOrders = styled.div`
  display: flex;
  flex-direction: column;
`

export const ReceiptOrder = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`

export const ReceiptOrderInput = styled(Input)`
  width: 15px;
  height: 15px;
`

export const ReceiptOrderItem = styled.div`
  border: 1.5px solid #E4E7F0;
  padding: 12px 15px;
  width: calc(100% - 15px);
  margin-left: 10px;
  background-color: ${props => (props.status === 'Usada' || props.status === 'Cancelada') ? '#8BC5FF' : (props.checked) ? '#E4E7F0' : '#fff'};
`

export const ReceiptOrdenTitle = styled.h4`
  font-size: 14px;
  font-weight: 500;
  margin: 0;
`

export const ReceiptOrdenBody = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 5px;
`

export const ReceiptOrdenBodyItem = styled.div`
  display: flex;
  align-items: center;
`

export const ReceiptOrdenName = styled.span`
  display: inline-block;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
`

export const ReceiptOrdenText = styled.span`
  display: inline-block;
  margin-left: 5px;
  font-size: 14px;
`

export const SaleList = styled.div`
  display: flex;
  flex-direction: column;
`

export const SaleItem = styled.div`
  border: 1.5px solid #E4E7F0;
  padding: 12px 15px;
  margin-bottom: 10px;
  cursor: pointer;
  :hover {
    background-color: #E4E7F0;
  }
`

export const SaleItemName = styled.h4`
  font-size: 15px;
  font-weight: 500;
  margin: 0px;
`

export const SaleItemBody = styled.div`
  display: flex;
  align-items: center;
  margin-top: 5px;
`

export const SaleItemDate = styled.span`
  display: inline-block;
  font-size: 13px;
  display: block;
  font-weight: 400;
  color: '#010101';
`

export const SaleItemAssessor = styled.div`
  margin-left: 10px;
  display: flex;
  align-items: center;
`

export const SaleItemAssessorName = styled.span`
  display: inline-block;
  display: inline-block;
  font-size: 13px;
  display: block;
  margin-left: 6px;
  font-weight: 400;
  color: '#010101';
`

export const ReceiptHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const ReceiptTitle = styled.h3`
  font-size: 18px;
  font-weight: 400;
  margin: 0;
`
export const ReceiptSale = styled.div`
  margin-top: 15px;
  margin-bottom: 15px;
  border: 1.5px solid #E4E7F0;
`

export const ReceiptBill = styled.div`
  margin-top: 15px;
  width: 100%;
`

export const BillNot = styled.div`
  padding: 30px;
  width: 100%;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
`

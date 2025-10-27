import styled from 'styled-components'

import { Button } from '../base'

export const ModalEvent = styled.div`
  width: ${props => (props.menu ? '25%' : 'auto')};
  cursor: pointer;
  transform-origin: left;
  :hover {
    text-decoration: underline;
  }
`

export const OrderItemVoucherNot = styled.span`
  text-align: center;
  font-size: 13px;
  font-weight: 400;
  color: #4A4A4A;
  display: inline-block;
  width: 100%;
`

export const SaleFormStyled = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`

export const SaleFormOrder = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
  border: 1.5px solid #E4E7F0;
`

export const SaleFormOrderHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border-bottom: 1.5px solid #E4E7F0;
`

export const SaleFormOrderTitle = styled.h4`
  font-size: 18px;
  font-weight: 400;
  margin: 0;
  width: 100%;
`

export const SaleFormListItem = styled.div`
  display: flex;
  flex-direction: column;
  padding-bottom: 10px;
`

export const SaleFormListItemTitle = styled.h5`
  font-size: 15px;
  font-weight: 400;
  padding-bottom: 3px;
  margin: 0;
`

export const SaleFormListItemPrice = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const SaleFormListItemCourse = styled.span`
  display: inline-block;
  margin-left: 10px;
  font-size: 13px;
`

export const SaleFormListItemValue = styled.span`
  font-size: 13px;
`

export const SaleFormDetailList = styled.div`
  padding: 15px 12px;
`

export const SaleFormDetail = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
`

export const SaleFormDetailLeft = styled.div`
  display: flex;
`

export const SaleFormDetailRight = styled.span`
  text-align: right;
  font-size: 14px;
  font-weight: 400;
`

export const SaleFormDetailNumber = styled.span`
  font-size: 14px;
  text-align: left;
  font-weight: 400;
  margin-right: 5px;
`

export const SaleFormDetailName = styled.span`
  font-size: 14px;
  text-align: left;
`

export const SaleFormDetailTotal = styled.div`
  display: flex;
  justify-content: space-between;
`

export const SaleFormDetailTotalName = styled.span`
  font-size: 14px;
  font-weight: 500;
`

export const SaleFormDetailTotalAmount = styled.span`
  font-size: 14px;
  font-weight: 500;
`

export const SaleFormActions = styled.div`
  margin-top: 15px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
`

export const SaleFormAdd = styled.a`
  width: 100%;
  border: 1px dashed #4A4A4A;
  color: #4A4A4A;
  font-size: 13px;
  font-weight: 400;
  text-align: center;
  padding: 5px 0;
  cursor: pointer;
  :hover {
    text-decoration: underline;
  }
`

export const SaleFormActionBtn = styled(Button)`
  width: 200px;
  font-weight: 500;
  font-size: 14px;
  margin-left: 10px;
  font-family: 'Montserrat', sans-serif;
  border-radius: 2px;
  text-transform: capitalize;
  :hover {
    background-color: #0058a7;
  }
`

export const SaleFormActionWhiteBtn = styled(Button)`
  width: 200px;
  font-weight: 500;
  font-size: 14px;
  margin-left: 10px;
  font-family: 'Montserrat', sans-serif;
  border-radius: 2px;
  text-transform: capitalize;
  border: 1px solid #cccccc;
  background-color: #fff;
  color: #010101;
  :hover {
    background-color: #cccccc;
  }
`

export const SaleFormActionRedBtn = styled(Button)`
  width: 200px;
  font-weight: 500;
  font-size: 14px;
  margin-left: 10px;
  font-family: 'Montserrat', sans-serif;
  border-radius: 2px;
  text-transform: capitalize;
  background-color: #EC0811;
  :hover {
    background-color: #ca070f;
  }
`

export const SaleFormHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const SaleFormHeaderTitle = styled.h4`
  margin: 0;
  text-align: left;
  font-size: 17px;
  font-weight: 400;
`

export const SaleFormHeaderBtn = styled(Button)`
  padding: 0px 15px;
  width: auto;
  text-transform: capitalize;
  font-weight: 300;
  font-size: 14px;
  font-family: 'Montserrat', sans-serif;
  :hover {
    background-color: #0058a7;
  }
`

export const SaleFormPayment = styled.div`
  margin-top: 20px;
  border: 1px solid #010101;
  padding: 10px;
  width: 100%;
`

export const SaleFormPaymentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid #010101;
`

export const SaleFormPaymentHeaderTitle = styled.h3`
  font-weight: 500;
  font-size: 15px;
  margin: 0;
  text-align: left;
`

export const SaleFormPaymentHeaderPrice = styled.span`
  font-size: 13px;
  font-weight: 400;
`

export const SaleFormPaymentBodyList = styled.ul`
  padding-top: 5px;
`

export const SaleFormPaymentBodyItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 5px;
`

export const SaleFormPaymentBodyItemName = styled.span`
  font-size: 12px;
`

export const SaleFormPaymentBodyItemPrice = styled.span`
  font-size: 12px;
  font-weight: 400;
`

export const OrderStyled = styled.div`
  display: flex;
  flex-direction: column;
  border: 1.5px solid #E4E7F0;
  margin-bottom: 15px;
`

export const OrderTitle = styled.h4`
  font-size: 18px;
  font-weight: 400;
  margin: 0;
  width: 100%;
`

export const OrdentButtonUpdate = styled(Button)`
  font-size: 13px;
  text-transform: capitalize;
  font-weight: 400;
  width: 200px;
  height: 40px;
  background-color: #010101;
  display: block;
  font-family: 'Montserrat', sans-serif;
  margin: 10px 0 10px auto;
  :hover{
    transform: scale(1.02)
  }
`

export const OrderItem = styled.div`
  margin-top: 15px;
  padding: 0 12px;
`

export const OrderItemLeft = styled.div`
  width: 30%;
`

export const OrderItemRight = styled.div`
  width: 70%;
  padding-left: 15px;
  display: flex;
  justify-content: space-between;
`

export const OrdenItemList = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`

export const OrderItemTitle = styled.h5`
  font-size: 15px;
  font-weight: 400;
  margin: 0 0 6px 0;
  text-align: left;
`

export const OrderItemText = styled.p`
  font-size: 11px;
  margin: 5px 0px 0px 0px;
  text-align: justify;
`

export const OrderItemCol4 = styled.div`
  width: 24%;
`

export const OrderItemCol5 = styled.div`
  width: 19.5%;
`

export const OrderItemCol6 = styled.div`
  width: 16%;
`

export const OrderItemCol3 = styled.div`
  width: 33%;
`

export const OrderInfoValue = styled.span`
  font-size: 12px;
`

export const OrderInfoValueMin = styled.span`
  font-size: 10px;
`

export const OrderItemCol = styled.div`
  width: 100%;
`

export const OrderItemColSearch = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
`

export const OrderItemColRight = styled(Button)`
  width: 100%;
  margin-top: 5px;
  padding: 0px;
  text-align: right;
  width: auto;
  height: auto;
  background-color: #fff;
  color: #0077e2;
  font-size: 12px;
  font-weight: 400;
  text-transform: capitalize;
  :hover {
    text-decoration: underline;
  }
`

export const OrderItemColContent = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const OrderItemVoucher = styled.div``

export const OrderHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  border-bottom: 1.5px solid #E4E7F0;
`

export const OrderHeaderActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`

export const OrderHeaderActionBtn = styled(Button)`
  width: auto;
  padding: 0px 10px;
  margin-left: 15px;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  background-color: #fff;
  border: 1px solid #EC0811;
  height: 28px;
  font-family: 'Montserrat', sans-serif;
  color: #EC0811;
  font-size: 13px;
  font-weight: 400;
  border-radius: 2px;
  :hover {
    background-color: #EC0811;
    color: #fff;
  }
`

export const OrderHeaderActionBtnSave = styled(OrderHeaderActionBtn)`
  border: 1px solid #0077E2;
  color: #0077E2;
  :hover {
    background-color: #0077E2;
    color: #fff;
  }
`

export const BillText = styled.p`
  margin: 0;
  font-size: 12px;
  text-align: justify;
`

export const BillSelection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3px;
  margin-bottom: 15px;
  border: 2px dashed #4A4A4A;
`

export const BillSelectionText = styled.h5`
  font-weight: 400;
  font-size: 13px;
  color: #747678;
  margin: 0 0 0 10px;
  text-align: left;
`

export const BillOptions = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`

export const BillOption = styled.div`
  width: 49%;
`

export const BillFile = styled.span`
  font-size: 11px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
`

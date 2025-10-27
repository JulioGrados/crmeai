import moment from 'moment'

import {
  FormItemSection,
  FormItemSectionThree,
  FormItemText
} from '../base/form/styles'
import { FormItem } from '../base'

export const VoucherInfo = ({
  code,
  date,
  amount,
  bank,
  operationNumber,
  paymentOrder,
  note,
  residue
}) => {
  return (
    <>
      <FormItemSection>
        <FormItemSectionThree>
          <FormItem label='Codigo'>
            <FormItemText>{code}</FormItemText>
          </FormItem>
        </FormItemSectionThree>
        <FormItemSectionThree>
          <FormItem label='Fecha'>
            <FormItemText>{moment(date).format('DD/MM/YYYY')}</FormItemText>
          </FormItem>
        </FormItemSectionThree>
        <FormItemSectionThree>
          <FormItem label='Monto'>
            <FormItemText>{amount}</FormItemText>
          </FormItem>
        </FormItemSectionThree>
      </FormItemSection>
      <FormItemSection>
        <FormItemSectionThree>
          <FormItem label='Banco'>
            <FormItemText>{bank && bank.name}</FormItemText>
          </FormItem>
        </FormItemSectionThree>
        <FormItemSectionThree>
          <FormItem label='N° Operación'>
            <FormItemText>{operationNumber}</FormItemText>
          </FormItem>
        </FormItemSectionThree>
        <FormItemSectionThree>
          <FormItem label='Saldo'>
            <FormItemText>{residue}</FormItemText>
          </FormItem>
        </FormItemSectionThree>
      </FormItemSection>
      <FormItem label='Nota'>{note}</FormItem>
    </>
  )
}

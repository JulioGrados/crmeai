import moment from 'moment'
import {
  Form,
  FormItem,
  Input,
  Spin,
  ButtonForm,
  ButtonFormWhite,
  Alert,
  TextArea,
  Checkbox
} from '../base'
import {
  ChargeBody,
  ChargeBodyTitle,
  ChargeBodyItem,
  ChargeBodyItemName,
  ChargeBodyItemText
} from './styles'
import { SelectAssessor } from '../assessor/selectAssessor'
import { useState } from 'react'

export const ChargeForm = ({ onSuccess, charge }) => {
  return (
    <ChargeBody>
      <ChargeBodyTitle>
        Referencia {charge.statusPayment} - #{charge.reference}
      </ChargeBodyTitle>
      <ChargeBodyItem>
        <ChargeBodyItemName>Cliente:</ChargeBodyItemName>
        <ChargeBodyItemText>{ charge.linked && charge.linked.ref && charge.linked.ref.firstName + ' ' + charge.linked.ref.lastName }</ChargeBodyItemText>
      </ChargeBodyItem>
      <ChargeBodyItem>
        <ChargeBodyItemName>Fecha de inicio:</ChargeBodyItemName>
        <ChargeBodyItemText>{ moment(charge.startDate).format('DD/MM/YYYY') }</ChargeBodyItemText>
      </ChargeBodyItem>
      <ChargeBodyItem>
        <ChargeBodyItemName>Fecha de fin:</ChargeBodyItemName>
        <ChargeBodyItemText>{ moment(charge.endDate).format('DD/MM/YYYY') }</ChargeBodyItemText>
      </ChargeBodyItem>
      <ChargeBodyItem>
        <ChargeBodyItemName>Monto:</ChargeBodyItemName>
        <ChargeBodyItemText>{ charge.amount + ' ' + charge.money }</ChargeBodyItemText>
      </ChargeBodyItem>
    </ChargeBody>
  )
}

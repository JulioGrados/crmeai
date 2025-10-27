import moment from 'moment'

import {
  FormItemSection,
  FormItemSectionLeft,
  FormItemSectionRight,
  FormItemSectionThree
} from '../base/form/styles'
import { FormItem, Input, Upload } from '../base'

import { SelectBank } from '../bank/select'

export const VoucherForm = ({
  code,
  date,
  residue,
  bank,
  operationNumber,
  note,
  image,
  handleChange
}) => {
  return (
    <>
      <FormItemSection>
        <FormItemSectionLeft>
          <FormItem label='Imagen'>
            <Upload name='imageFile' image={image} onChange={handleChange} preview/>
          </FormItem>
        </FormItemSectionLeft>
        <FormItemSectionRight>
          <FormItemSectionThree>
            <FormItem label='Fecha'>
              <Input
                placeholder='Fecha'
                name='date'
                type='date'
                value={moment(date).format('YYYY-MM-DD')}
                disabled
              />
            </FormItem>
          </FormItemSectionThree>
          <FormItemSectionThree>
            <FormItem label='Residuo'>
              <Input
                type='number'
                placeholder='Residuo'
                name='residue'
                required
                value={residue}
                disabled
              />
            </FormItem>
          </FormItemSectionThree>
          <FormItemSectionThree>
            <FormItem label='Código'>
              <Input
                placeholder='Se genera código con nº de operación y banco'
                name='code'
                required
                disabled
                value={code}
                isGenerate
              />
            </FormItem>
          </FormItemSectionThree>
          <FormItemSectionThree>
            <FormItem label='N° Operación'>
              <Input
                placeholder='N° Operación'
                name='operationNumber'
                required
                value={operationNumber}
                disabled
              />
            </FormItem>
          </FormItemSectionThree>
          <FormItemSectionThree>
            <FormItem label='Banco'>
              <SelectBank required bank={bank} onChange={handleChange} disabled />
            </FormItem>
          </FormItemSectionThree>
          <FormItemSectionThree>
            <FormItem label='Nota'>
              <Input
                placeholder='Nota'
                name='note'
                required
                value={note}
                disabled
              />
            </FormItem>
          </FormItemSectionThree>
        </FormItemSectionRight>
      </FormItemSection>
    </>
  )
}

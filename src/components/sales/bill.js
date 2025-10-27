import { useEffect, useState } from 'react'
import { FormItem, Checkbox, Input, File } from '../base'
import { usePipe, useReceipt, useCompanies, useSale, useLeads } from '../../hooks'
import {
  BillSelection,
  BillSelectionText,
  BillOptions,
  BillOption,
  BillFile,
  OrderItem,
  OrderItemLeft,
  OrderItemRight,
  OrderItemTitle,
  OrderItemText,
  OrderItemCol,
  OrdentButtonUpdate
} from './styles'

export const BillForm = ({ receipt = {}, sale, order, onChange, disabled, onSuccess, isPaid }) => {
  const { company } = useCompanies()
  const { pipe } = usePipe()
  const [receiptFile, changeFile] = useState(null)
  const { update, loading, error } = useReceipt()
  const { user } = useLeads()
  const { sales, update: updateSale } = useSale(user._id)

  useEffect(() => {
    if (receipt.ref && receipt.ref._id) {
      const data = {
        ...receipt.ref
      }
      onChange(data, 'receipt')
    }
  }, [receipt.ref])

  useEffect(() => {
    if (receipt.isBill && company) {
      onChange(
        { ...receipt, businessName: company.businessName, ruc: company.ruc },
        'receipt'
      )
    }
  }, [receipt.isBill])

  const handleChange = (value, name) => {
    receipt[name] = value
    onChange(receipt, 'receipt')
  }

  const { isBill = false, ruc, dni, name, businessName, code = '', file = '', sequential = '', serie = '' } =
    receipt || {}

  disabled = disabled && pipe !== 'accounting'

  return (
    <OrderItem>
      <OrderItemLeft>
        <OrderItemTitle>Boleta ó factura</OrderItemTitle>
        <OrderItemText>
          Por defecto esta la opción de boleta, para una factura, selecciona el
          check y completa las opciones adicionales
        </OrderItemText>
      </OrderItemLeft>
      <OrderItemRight>
        <OrderItemCol>
          <BillSelection>
            <Checkbox
              disabled={disabled}
              name='isBill'
              value={isBill}
              onChange={handleChange}
            />
            <BillSelectionText>
              ¿Deseas establecer una factura?
            </BillSelectionText>
          </BillSelection>

          {isBill
            ? (
                <BillOptions>
                  <BillOption>
                    <FormItem label='RUC'>
                      <Input
                        disabled={disabled}
                        type='text'
                        placeholder='RUC'
                        name='ruc'
                        required
                        value={ruc}
                        onChange={handleChange}
                      />
                    </FormItem>
                  </BillOption>
                  <BillOption>
                    <FormItem label='Razón Social'>
                      <Input
                        disabled={disabled}
                        placeholder='Razón Social'
                        name='businessName'
                        required
                        value={businessName}
                        onChange={handleChange}
                      />
                    </FormItem>
                  </BillOption>
                </BillOptions>
              )
            : (
                <BillOptions>
                  <BillOption>
                    <FormItem label='Name'>
                      <Input
                        disabled={disabled}
                        placeholder='Name'
                        name='name'
                        required
                        value={name || ''}
                        onChange={handleChange}
                      />
                    </FormItem>
                  </BillOption>
                  <BillOption>
                    <FormItem label='Dni'>
                      <Input
                        disabled={disabled}
                        type='number'
                        placeholder='DNI'
                        name='dni'
                        required
                        value={dni}
                        onChange={handleChange}
                      />
                    </FormItem>
                  </BillOption>
                </BillOptions>
              )}
          {pipe === 'accounting' && isPaid && (
            <BillOptions>
              <BillOption>
                <FormItem label='Serie'>
                  <Input
                    disabled={disabled}
                    placeholder='Serie'
                    name='serie'
                    required
                    value={serie || ''}
                    onChange={handleChange}
                  />
                </FormItem>
              </BillOption>
              <BillOption>
                <FormItem label='Número'>
                  <Input
                    disabled={disabled}
                    placeholder='Número'
                    name='sequential'
                    required
                    value={sequential || ''}
                    onChange={handleChange}
                  />
                </FormItem>
              </BillOption>
              <BillOption>
                <FormItem label='Recibo'>
                  <File required onChange={handleChange} name='file' file={file || ''} />
                </FormItem>
              </BillOption>
            </BillOptions>
          )}
        </OrderItemCol>
      </OrderItemRight>
    </OrderItem>
  )
}

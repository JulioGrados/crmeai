import { useEffect, useState } from 'react'
import { FormItem } from '../base'

import {
  OrderItem,
  OrderItemLeft,
  OrdenItemList,
  OrderItemTitle,
  OrderItemVoucherNot,
  OrderItemCol,
  OrderItemColSearch,
  OrderItemColRight,
  OrderItemVoucher
} from './styles'

import { SearchVoucher } from '../vouchers/search'
import { VoucherForm } from './voucherForm'

export const Voucher = ({ voucher, onChange, show, changeShow }) => {
  const [find, setFind] = useState(false)
  const voucherData = voucher
    ? voucher.ref
      ? { ...voucher.ref, isNew: false }
      : voucher
    : undefined

  const { _id } = voucherData || {}

  useEffect(() => {
    if (_id) {
      changeShow(true)
    }
  }, [_id])

  const handleChange = (value, name) => {
    const data = {
      ...voucherData,
      [name]: value
    }
    onChange(data, 'voucher')
  }

  const handleSelect = data => {
    data.isNew = false
    onChange(data, 'voucher')
  }

  const reset = () => {
    setFind(false)
    onChange(undefined, 'voucher')
    changeShow(false)
  }

  return (
    <OrderItem>
      <OrderItemTitle>Voucher:</OrderItemTitle>
      <OrdenItemList>
        <OrderItemCol>
          <FormItem >
            <OrderItemColSearch>
              <SearchVoucher
                handleFind={setFind}
                handleReset={reset}
                onSelect={voucher => {
                  handleSelect(voucher)
                  changeShow(true)
                }}
              />
            </OrderItemColSearch>

            <OrderItemColRight onClick={reset}>
              Eliminar voucher
            </OrderItemColRight>
          </FormItem>
          {show &&
            <OrderItemVoucher>
              <VoucherForm {...voucher} handleChange={handleChange} />
            </OrderItemVoucher>
          }
          {
            find &&
              <OrderItemVoucherNot>No existe el voucher buscado</OrderItemVoucherNot>
          }
        </OrderItemCol>
      </OrdenItemList>
    </OrderItem>
  )
}

import { Voucher } from './voucher'
import { BillForm } from './bill'

export const Payment = ({
  order,
  sale,
  onChange,
  show,
  changeShow,
  disabled,
  onSuccess,
  isPaid
}) => {
  const { voucher } = order

  const handleChange = (value, name) => {
    order[name] = value
    onChange(order)
  }

  return (
    <>
      <Voucher
        voucher={voucher}
        onChange={handleChange}
        show={show}
        changeShow={changeShow}
      />
    </>
  )
}

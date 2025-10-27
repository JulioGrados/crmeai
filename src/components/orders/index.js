import { Table } from '../base/table'
import { IconPlus } from '../icons'
import moment from 'moment'
import { useOrders } from '../../hooks'
import Link from 'next/link'

import {
  HeaderTemplate,
  HeaderTemplateTitle,
  HeaderTemplateActions,
  HeaderTemplateBtnColor,
  BodyTemplateList
} from '../templates/styles'

export const Orders = ({ values = [] }) => {
  const { orders } = useOrders()

  const columns = [
    {
      title: 'Fecha',
      key: 'voucherDate',
      render: voucherDate => moment(voucherDate).add(5, 'hours').format('DD/MM/YYYY')
    },
    {
      title: 'Pago',
      key: 'quotaNumber',
      render: quotaNumber => `Pago ${quotaNumber}`
    },
    {
      title: 'Asesor',
      key: 'assessorUsername'
    },
    {
      title: 'Email estudiante',
      key: 'linkedEmail'
    },
    {
      title: 'Nombres estudiante',
      key: 'linkedFirstName'
    },
    {
      title: 'Apellidos estudiante',
      key: 'linkedLastName'
    },
    {
      title: 'DNI estudiante',
      key: 'linkedDNI'
    },
    {
      title: 'Celular estudiante',
      key: 'linkedMobile'
    },
    {
      title: 'Curso',
      key: 'courseName'
    },
    {
      title: 'Voucher',
      key: 'voucherCode'
    },
    {
      title: 'Tipo',
      key: 'receiptType'
    },
    {
      title: 'Serie',
      key: 'receiptSerie'
    },
    {
      title: 'Número',
      key: 'receiptSequential'
    },
    {
      title: 'Monto',
      key: 'amount',
      render: amount => <span>{amount}</span>
    },
    {
      title: 'Moneda',
      key: 'currency'
    }
  ]
  return (
    <>
      <HeaderTemplate>
        <HeaderTemplateTitle>Ordenes</HeaderTemplateTitle>
        <HeaderTemplateActions>
          {/* <Link href='/orders/agregar'>
            <HeaderTemplateBtnColor>
              <IconPlus size='15px' color='#fff' />
            </HeaderTemplateBtnColor>
          </Link> */}
        </HeaderTemplateActions>
      </HeaderTemplate>
      <BodyTemplateList>
        <Table
          columns={columns}
          dataSource={values.length ? values : orders}
          pagination={{ perPage: 15 }}
        />
      </BodyTemplateList>
    </>
  )
}

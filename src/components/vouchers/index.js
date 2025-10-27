import { Table } from '../base/table/table'
import { IconPlus, IconMagnifier2 } from '../icons'
import moment from 'moment'
import { useVoucher } from '../../hooks'
import Link from 'next/link'

import {
  HeaderTemplate,
  HeaderTemplateTitle,
  HeaderTemplateActions,
  HeaderTemplateBtnColor,
  BodyTemplateList,
  HeaderTemplateSearch,
  HeaderTemplateInput
} from '../templates/styles'
import { useEffect, useState } from 'react'
import { payloadToData } from 'utils/functions/voucher'
import { Alert } from '../base'

export const Vouchers = ({ values = [] }) => {
  const { vouchers, catalog, error } = useVoucher()
  const [code, setCode] = useState('')
  const [data, setData] = useState([])

  const handleSearch = async () => {
    const list = await catalog({ query: { operationNumber: code, annular: false } })
    const array = list.map(item => payloadToData(item))
    setData(array)
  }

  const columns = [
    {
      title: 'Codigo',
      key: 'code'
    },
    {
      title: 'Fecha',
      key: 'date',
      render: date => moment(date).add(5, 'hours').format('DD/MM/YYYY')
    },
    {
      title: 'Monto',
      key: 'amount',
      render: amount => <span>S/. {amount}</span>
    },
    {
      title: 'Moneda',
      key: 'currency'
    },
    {
      title: 'N° de operación',
      key: 'operationNumber'
    },
    {
      title: 'Banco',
      key: 'bankName'
    },
    {
      title: 'Asesor',
      key: 'assignedName'
    },
    {
      title: 'Residuo',
      key: 'residue'
    }
  ]
  return (
    <>
      <HeaderTemplate>
        <HeaderTemplateTitle>Vouchers</HeaderTemplateTitle>
        <HeaderTemplateActions>
          <HeaderTemplateSearch>
            <HeaderTemplateInput placeholder='Ingresa el Nº de operación' onChange={e => setCode(e.target.value)} />
            <HeaderTemplateBtnColor left onClick={handleSearch}>
              <IconMagnifier2 />
            </HeaderTemplateBtnColor>
          </HeaderTemplateSearch>
          <Link href='/vouchers/agregar'>
            <HeaderTemplateBtnColor>
              <IconPlus size='15px' color='#fff' />
            </HeaderTemplateBtnColor>
          </Link>
        </HeaderTemplateActions>
      </HeaderTemplate>
      {
        error && (
          <Alert type='error'>{error}</Alert>
        )
      }
      <BodyTemplateList>
        <Table
          columns={columns}
          dataSource={data.length ? data : vouchers}
        />
      </BodyTemplateList>
    </>
  )
}

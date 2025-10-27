import moment from 'moment'
import { IconCallCenter } from '../icons'
import {
  useSession,
  useLeads,
  useSale
} from '../../hooks'

import {
  BillNot
} from './styles'
import { List } from './list'
import { Detail } from './detail'
import { useState } from 'react'
import { Bill } from './bill'

export const ReceiptOptions = ({ receipt, onSuccess }) => {
  const { loggedUser } = useSession()
  const { user } = useLeads()
  const { sales } = useSale(user._id)

  const [option, setOption] = useState()
  const [status, setStatus] = useState('initial')
  const [filter, setFilter] = useState([])

  const handleSale = (idx) => {
    const sale = sales[idx]
    if (sale) {
      const { orders } = sale
      // console.log('orders', orders)
      const result = orders.filter(item => item.status !== 'Por Pagar')
      // console.log('result', result)
      setOption(sale)
      setFilter(result)
      setStatus('add')
    }
  }

  const handleAdd = sale => {
    if (sale) {
      // console.log('sale', sale)
      setOption(sale)
      setStatus('add')
    }
  }

  return (
    <>
        {
          status === 'initial' &&
          <List sales={sales} handleSale={handleSale} />
        }
        {
          status === 'detail' &&
          <Detail sale={option} handleAdd={handleAdd} />
        }
        {
          status === 'add'
            ? filter.length
              ? <Bill sale={option} orders={filter} onSuccess={onSuccess} />
              : <BillNot>No existen ordenes pagadas</BillNot>
            : ''
        }
    </>
  )
}

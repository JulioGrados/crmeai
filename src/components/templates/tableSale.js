import { useLeads, useSale } from '../../hooks'
import { SelectSale } from './sale'
import { useEffect } from 'react'

export const TableSale = ({ list, onChange, sale, template }) => {
  const { user } = useLeads()
  const { sales } = useSale(user._id)
  // console.log('sales', sales)
  // console.log('sale', sale)
  useEffect(() => {
    if (sales.length > 0) {
      handleChange(template, sales.reverse()[0])
    }
  }, [])

  const handleChange = (template, sale) => {
    const index = list.findIndex(item => item._id === template._id)
    if (index !== -1) {
      list[index].sale = sale
    }
    onChange(JSON.parse(JSON.stringify(list)))
  }

  const render = (
    <SelectSale
      sales={sales}
      sale={sale}
      onChange={saleSelect => handleChange(template, saleSelect)}
    />
  )

  return render
}

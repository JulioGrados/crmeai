import { Select } from '../base'

export const SelectSale = ({ sales, sale, onChange, name }) => {
  const customStyles = {
    menu: (provided, state) => ({
      ...provided,
      height: '40px'
    }),
    option: (provided, state) => ({
      ...provided,
      height: '20px',
      minHeight: '20px',
      lineHeight: '20px',
      fontSize: '13px',
      padding: '0px 5px'
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: 0,
      fontSize: '12px',
      height: '30px',
      minHeight: '30px',
      border: state.isSelected ? '1px solid #0077e2' : '1px solid #cbcccd',
      boxShadow: 'none'
    })
  }

  const options = sales.map(sale => ({
    ...sale,
    value: sale._id,
    label: 'Venta: ' + sale.name
  }))

  let selected
  if (sale) {
    selected = {
      ...sale,
      value: sale._id,
      label: 'Venta: ' + sale.name
    }
  }

  return (
    <Select
      placeholder='Escoge una venta'
      options={options}
      value={selected}
      onChange={sale => onChange(sale, name)}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={40}
      styles={customStyles}
    />
  )
}

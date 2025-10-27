import Select from 'react-select'

export const SelectLost = ({ value, onSelect }) => {
  const customStyles = {
    menu: (provided, state) => ({
      ...provided,
      height: '70px'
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

  const items = [
    'Desea clases en vivo',
    'Desea clases presenciales',
    'Desea diplomado',
    'Desea que no lo contacten',
    'Llamar en 1 mes',
    'Llamar en 2 meses',
    'Llamar en 3 meses',
    'Llamar en más de 3 meses',
    'Muchas llamadas y whatsapps seguidos sin contestar',
    'No está interesado',
    'No tiene dinero',
    'Número no existe',
    'Número suspendido',
    'Número temporalmente fuera de servicio',
    'Nunca contestó llamadas ni whatsapps'
  ]

  const options = items.map(item => ({
    value: item,
    label: item
  }))

  let originValue
  if (value) {
    originValue = options.find(
      item => item.value === value || item.label === value
    )
  }

  return (
    <Select
      placeholder='Selecciona una opción'
      options={options}
      value={originValue}
      onChange={onSelect}
      className="single-select"
      classNamePrefix="react-select"
      menuPlacement="auto"
      maxMenuHeight={70}
      styles={customStyles}
    />
  )
}

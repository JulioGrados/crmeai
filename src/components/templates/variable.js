import { InputSelect } from '../base'
import { IconTrash } from '../icons'

import { VariableItemInfo, VariableItemTrash } from './styles'

export const Variable = ({ varibale, id, onChange, onDelete }) => {
  const options = getOptions()

  const handleCahnge = ({ valueInput, valueSelect }) => {
    const data = {
      name: valueInput,
      field: valueSelect && valueSelect.value
    }
    onChange(id, data)
  }

  const inputValue = varibale && varibale.name

  let selected
  if (varibale && varibale.field) {
    selected = options.find(item => item.value === varibale.field)
  }

  return (
    <>
      <VariableItemInfo>
        <InputSelect
          input={{
            placeholder: 'name'
          }}
          select={{
            placeholder: 'Selecciona el campo',
            options
          }}
          valueInput={inputValue}
          valueSelect={selected}
          onChange={handleCahnge}
        />
      </VariableItemInfo>
      <VariableItemTrash onClick={() => onDelete(id)}>
        <IconTrash />
      </VariableItemTrash>
    </>
  )
}

const getOptions = () => [
  {
    label: 'Nombre del Negocio',
    value: 'linked.firstName'
  },
  {
    label: 'Username del Negocio',
    value: 'linked.username'
  },
  {
    label: 'Teléfono del participante',
    value: 'user.mobile'
  },
  {
    label: 'Nombre del Asesor',
    value: 'assigned.names'
  },
  {
    label: 'Número del Asesor',
    value: 'assigned.mobile'
  },
  {
    label: 'Nombre del curso',
    value: 'course.name'
  },
  {
    label: 'Fecha de inicio del curso',
    value: 'course.published'
  },
  {
    label: 'Precio del curso',
    value: 'course.price'
  },
  {
    label: 'Precio oferta del curso',
    value: 'course.priceOffert'
  },
  {
    label: 'Brochure del curso',
    value: 'course.brochure'
  },
  {
    label: 'Horas academicas del curso',
    value: 'course.academicHours'
  },
  {
    label: 'Horas academicas del curso',
    value: 'course.academicHours'
  },
  {
    label: 'Nombre del Profesor',
    value: 'course.teacherName'
  },
  {
    label: 'Descripción del Profesor',
    value: 'course.teacherDescription'
  },
  {
    label: 'Primer Pago de la venta',
    value: 'sale.firstPayDate'
  },
  {
    label: 'saldo la venta',
    value: 'sale.residue'
  },
  {
    label: 'cursos saldo de la venta',
    value: 'sale.courseResiude'
  },
  {
    label: 'Plazo de pago',
    value: 'sale.closeDate'
  }
]

import { Elements } from './elements'

export const AddElemets = ({
  value,
  extras = [],
  onChange,
  type = 'email'
}) => {
  const elements = extras
    .filter(item => item.type === type)
    .map(extra => ({ ...extra, id: extra._id || extra.id }))

  if (value || (!value && elements.length === 0)) {
    elements.unshift({
      value,
      type: type,
      code: undefined,
      use: 'Principal',
      id: 'principal'
    })
  }

  const handleChange = item => {
    if (item.id === 'principal') {
      onChange(item.value, type)
    } else {
      const index = extras.findIndex(extra => {
        return extra.id === item.id || extra._id === item.id
      })
      if (index !== -1) {
        extras[index] = item
      } else {
        extras.push(item)
      }
      onChange(extras, 'extras')
    }
  }

  const handleDelete = id => {
    let deleteId = id
    let newValue
    if (id === 'principal') {
      deleteId = elements[1].id
      newValue = elements[1].value
    }
    const index = extras.findIndex(extra => {
      return extra.id === deleteId || extra._id === deleteId
    })
    if (index !== -1) {
      extras.splice(index, 1)
      onChange(extras, 'extras')
    }
    if (newValue) {
      onChange(newValue, type)
    }
  }

  return (
    <Elements
      type={type}
      elements={elements}
      onChange={handleChange}
      onDelete={handleDelete}
    />
  )
}

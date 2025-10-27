import { Items } from './itemsDouble'

export const AddItems = ({
  value,
  academicLevel = [],
  onChange
}) => {
  const items = academicLevel
    .map(extra => ({ ...extra, id: extra._id || extra.id }))

  if (value || (!value && items.length === 0)) {
    items.unshift({
      profession: '',
      degree: '',
      id: 1
    })
    academicLevel = items
  }

  const handleChange = item => {
    const index = academicLevel.findIndex(extra => {
      return extra.id === item.id || extra._id === item.id
    })
    if (index !== -1) {
      academicLevel[index] = item
    } else {
      academicLevel.push(item)
    }
    onChange(academicLevel, 'academicLevel')
  }

  const handleDelete = id => {
    const deleteId = id
    let newValue
    const index = academicLevel.findIndex(extra => {
      return extra.id === deleteId || extra._id === deleteId
    })
    if (index !== -1) {
      academicLevel.splice(index, 1)
      onChange(academicLevel, 'academicLevel')
    }
    if (newValue) {
      onChange(newValue)
    }
  }

  return (
    <Items
      items={items}
      onChange={handleChange}
      onDelete={handleDelete}
    />
  )
}

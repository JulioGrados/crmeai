import { Element } from './element'
import { IconTrash } from '../icons'
import { Confirm } from '../base'

import { SelectCourseItem, SelectContainer, SelectPlussItem } from './styles'
import { Item } from './itemDouble'

export const Items = ({ items = [], onChange, onDelete }) => {
  const handleChange = ({ id, profession, degree }) => {
    const index = items.findIndex(item => item.id === id)
    if (index === -1) {
      items.push({ id, profession, degree })
    } else {
      items[index].profession = profession
      items[index].degree = degree
    }
    onChange({ id, profession, degree })
  }

  const handleAdd = () => {
    onChange({
      id: items.length + 1,
      profession: undefined,
      degree: undefined
    })
  }

  return (
    <div>
      {items.length > 0 &&
        items.map((element, idx) => (
          <SelectCourseItem total={items.length} key={idx}>
            <SelectContainer total={items.length}>
              <Item
                id={element.id}
                {...element}
                onChange={handleChange}
              />
            </SelectContainer>
            {items.length > 1 && (
              <>
                <a onClick={() => onDelete(element.id)}>
                  <IconTrash size='10px' />
                </a>
              </>
            )}
          </SelectCourseItem>
        ))}

      {items.length > 0 && (
        <SelectPlussItem href='#' onClick={handleAdd}>
          + añadir uno más
        </SelectPlussItem>
      )}
    </div>
  )
}

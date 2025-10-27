import { Element } from './element'
import { IconTrash } from '../icons'
import { Confirm } from '../base'

import { SelectCourseItem, SelectContainer, SelectPlussItem } from './styles'

export const Elements = ({ elements = [], onChange, onDelete, type }) => {
  const handleChange = ({ id, value, use }) => {
    const index = elements.findIndex(item => item.id === id)
    if (index === -1) {
      elements.push({ id, value, use, type })
    } else {
      elements[index].value = value
      elements[index].use = use
    }
    onChange({ id, value, use, type })
  }

  const handleAdd = () => {
    onChange({
      id: elements.length + 1 + type,
      value: '',
      use: 'Personal',
      type
    })
  }

  return (
    <div>
      {elements.length > 0 &&
        elements.map((element, idx) => (
          <SelectCourseItem total={elements.length} key={idx}>
            <SelectContainer total={elements.length}>
              <Element
                id={idx === 0 ? 'principal' : element.id}
                {...element}
                onChange={handleChange}
                type={type}
              />
            </SelectContainer>
            {elements.length > 1 && (
              <>
                <a onClick={() => onDelete(element.id)}>
                  <IconTrash size='10px' />
                </a>
              </>
            )}
          </SelectCourseItem>
        ))}

      {elements.length > 0 && (
        <SelectPlussItem href='#' onClick={handleAdd}>
          + añadir uno más
        </SelectPlussItem>
      )}
    </div>
  )
}

import { useState, useEffect } from 'react'
import { Variable } from './variable'

import { VariablePlus, VariableItem, VariableList } from './styles'

export const Variables = ({ variables = [], onChange, name }) => {
  const [showList, changeShowList] = useState(variables.length > 0)

  useEffect(() => {
    if (variables.length === 0) {
      changeShowList(false)
    }
  }, [variables.length])

  const handelAddShow = () => {
    handleAdd()
    changeShowList(true)
  }

  const handleChange = (id, data) => {
    variables[id] = data
    onChange(variables, name)
  }

  const handleAdd = () => {
    variables.push({
      name: '',
      field: undefined
    })
    onChange(variables, name)
  }

  const handleDelete = id => {
    variables.splice(id, 1)
    onChange(variables, name)
  }

  return (
    <>
      {!showList && (
        <VariablePlus onClick={handelAddShow}>+ Agregar Variables</VariablePlus>
      )}
      {showList && (
        <>
          <VariableList>
            {variables.map((varibale, idx) => (
              <VariableItem key={idx}>
                <Variable
                  key={idx}
                  id={idx}
                  varibale={varibale}
                  onChange={handleChange}
                  onDelete={handleDelete}
                />
              </VariableItem>
            ))}
          </VariableList>
          <VariablePlus onClick={handleAdd}>+ Anadir otro</VariablePlus>
        </>
      )}
    </>
  )
}

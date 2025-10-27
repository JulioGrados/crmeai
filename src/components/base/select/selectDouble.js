import { useState, useEffect } from 'react'
import { Select } from '../../base'

import { FormElementMedio } from './styles'

export const SelectDouble = ({
  selectOne,
  selectTwo,
  profession = '',
  degree = '',
  onChange
}) => {
  const [dataProfession, setDataProfession] = useState(profession)
  const [dataDegree, setDataDegree] = useState(degree)

  useEffect(() => {
    setDataProfession(profession)
    setDataDegree(degree)
  }, [profession, degree])

  const handleChangeDegree = (value) => {
    const data = value.label
    setDataDegree(value)
    onChange({
      value1: data,
      value2: dataProfession.label
    })
  }

  const handleChangeProfession = (value) => {
    const data = value.label
    setDataProfession(value)
    onChange({
      value1: dataDegree.label,
      value2: data
    })
  }

  const customStyles = {
    menu: (provided, state) => ({
      ...provided
    }),
    option: (provided, state) => ({
      ...provided,
      padding: '0px 5px',
      fontSize: '10px'
    }),
    control: (provided, state) => ({
      ...provided,
      borderRadius: 0,
      fontSize: '10px',
      minHeight: '30px',
      border: state.isSelected ? '1px solid #0077e2' : '1px solid #cbcccd',
      boxShadow: 'none'
    })
  }

  return (
    <>
      <FormElementMedio>
        <Select
          {...selectTwo}
          value={dataDegree}
          onChange={handleChangeDegree}
          styles={customStyles}
        />
      </FormElementMedio>
      <FormElementMedio>
        <Select
          {...selectOne}
          value={dataProfession}
          onChange={handleChangeProfession}
          styles={customStyles}
        />
      </FormElementMedio>
    </>
  )
}

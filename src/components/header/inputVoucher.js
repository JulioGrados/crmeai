import { useProgress, useVoucher } from '../../hooks'
import { HeaderInput } from './styles'
import { useState } from 'react'

import { ListSearchLead } from './listSearch'

export const InputVoucher = ({ info, handleVoucher }) => {
  const { search } = useVoucher()

  const [value, setValue] = useState(info)
  const [page, isPage] = useState(info)

  const pressCharacter = async e => {
    if (e.keyCode === 27 || e.keyCode === 13) {
      console.log('value', value)
      const dato = await search(value)
      handleVoucher(dato)
      // setValue('')
    }
  }

  const handleSearch = value => {
    setValue(value)
    isPage(false)
  }

  const clearValue = () => {
    isPage(true)
  }

  return (
    <>
      <HeaderInput
        onChange={handleSearch}
        value={value}
        onBlur={() => setValue(value)}
        name='search'
        placeholder='Buscar'
        onKeyDown={pressCharacter}
      />
    </>
  )
}

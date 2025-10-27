import { useState } from 'react'
import { useVoucher } from '../../hooks'
import { Select } from '../base'
import { IconGlass } from '../icons'

import { SearchInput, SerachBtn } from './styles'

export const SearchVoucher = ({ onSelect, handleFind, handleReset }) => {
  const { detail } = useVoucher()
  const [value, setValue] = useState('')

  const handleChange = event => {
    setValue(event)
  }

  const handleSearch = async () => {
    if (value) {
      const params = {
        query: {
          code: value,
          annular: false
        }
      }
      const voucher = await detail(params)
      // console.log('voucher', voucher)
      if (voucher.success) {
        handleFind(false)
        onSelect(voucher)
      } else {
        handleReset()
        handleFind(true)
      }
    }
  }

  return (
    <>
      <SearchInput
        name='voucher'
        type='text'
        value={value}
        placeholder='Buscar voucher'
        onChange={handleChange}
      />
      <SerachBtn onClick={handleSearch}>
        <IconGlass />
      </SerachBtn>
    </>
  )
}

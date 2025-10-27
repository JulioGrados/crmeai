import { useState } from 'react'
import { Input } from '../input'

import { BillFile } from './styles'

export const File = ({ file, name, onChange }) => {
  const [receipt, setReceipt] = useState('')
  const handleChange = (file, name) => {
    var reader = new window.FileReader()
    reader.onload = function (e) {
      setReceipt(file)
    }
    reader.readAsText(file)
    onChange && onChange(file, name)
  }

  return (
    <>
      <Input
        type='file'
        placeholder='Recibo'
        name={name}
        required
        onChange={handleChange}
      />
      <BillFile>{receipt ? receipt.name : file ? file.name ? file.name : file : ''}</BillFile>
    </>
  )
}

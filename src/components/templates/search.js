import { IconSearch } from '../icons'
import { useState, useRef, useEffect } from 'react'

import { HeaderTemplateBtn } from './styles'

import { Input } from '../base'

export const SearchTemplate = ({ value = '', onChange }) => {
  const [show, changeShow] = useState(false)
  const input = useRef(null)

  useEffect(() => {
    if (show) {
      input.current.focus()
    }
  }, [show])

  const clear = () => {
    onChange('')
    changeShow(false)
  }

  const pressCharacter = e => {
    if (e.keyCode === 27 || e.keyCode === 13) {
      clear()
    }
  }

  return (
    <>
      {!show ? (
        <HeaderTemplateBtn onClick={() => changeShow(true)}>
          <IconSearch size='15px' />
        </HeaderTemplateBtn>
      ) : (
        <Input
          value={value}
          onChange={value => onChange(value)}
          ref={input}
          onBlur={clear}
          onKeyDown={pressCharacter}
          placeholder='Escribir nombre de la plantilla'
        />
      )}
    </>
  )
}

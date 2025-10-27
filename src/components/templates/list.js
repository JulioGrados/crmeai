import { useTemplates } from '../../hooks'
import { TemplateItem } from './item'
import { IconPlus } from '../icons'
import Link from 'next/link'
import { useState } from 'react'

import {
  HeaderTemplate,
  HeaderTemplateTitle,
  HeaderTemplateActions,
  HeaderTemplateBtnColor,
  BodyTemplateList
} from './styles'

import { SearchTemplate } from './search'

export const TemplatesList = ({ type }) => {
  const { templates } = useTemplates(type)
  const [search, changeSearch] = useState('')

  const list = templates.filter(item => {
    return !search || item.name.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <>
      <HeaderTemplate>
        <HeaderTemplateTitle>Plantillas de {type}</HeaderTemplateTitle>
        <HeaderTemplateActions>
          <SearchTemplate value={search} onChange={changeSearch} />
          <Link href={`/${type.toLowerCase()}s/agregar`}>
            <HeaderTemplateBtnColor>
              <IconPlus size='15px' color='#fff' />
            </HeaderTemplateBtnColor>
          </Link>
        </HeaderTemplateActions>
      </HeaderTemplate>
      <BodyTemplateList>
        {list.map(item => (
          <TemplateItem key={item._id} {...item} type={type} />
        ))}
      </BodyTemplateList>
    </>
  )
}

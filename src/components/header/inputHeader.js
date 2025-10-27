import { useDeals, useProgress } from '../../hooks'
import { HeaderInput } from './styles'
import { useState } from 'react'

import { ListSearchLead } from './listSearch'

export const InputHeader = ({ info }) => {
  const { list } = useDeals()
  const { progresses } = useProgress({ pipe: 'deals' })

  const [value, setValue] = useState(info)
  const [page, isPage] = useState(info)

  progresses.forEach(item => {
    const dealGroup = list.find(group => group.progress === item._id)
    dealGroup &&
      (dealGroup.deals = dealGroup.deals
        .slice()
        .sort((a, b) => new Date(a.startDate) - new Date(b.startDate)))

    item.items = dealGroup ? dealGroup.deals : []
    item.total = item.items.length
    item.alert = item.items.filter(deal => {
      return deal.statusActivity === 'delay'
    }).length
  })

  const prospects = []

  progresses.forEach(element => {
    element.items.forEach(
      item => item.status !== 'Ganado' && prospects.push(item)
    )
  })

  const deals = prospects
    .filter(item => {
      const includeNames =
        item.names && item.names.toLowerCase().includes(value.toLowerCase())
      const includeEmail =
        item.email && item.email.toLowerCase().includes(value.toLowerCase())
      const includeMobile =
        item.mobile && item.mobile.toString().includes(value.toLowerCase())
      const includeExtra =
        item.client && item.client.extras && item.client.extras.some(extra => extra.type === 'mobile' && extra.value === value)
      return !value || includeNames || includeEmail || includeMobile || includeExtra
    })
    .slice(0, 10)

  const pressCharacter = e => {
    if (e.keyCode === 27 || e.keyCode === 13) {
      setValue('')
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
      {!page && value && <ListSearchLead deals={deals} value={value} clearValue={clearValue} />}
    </>
  )
}

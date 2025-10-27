import { useLeads, useStorage } from '../../hooks'
import { getNamesUser } from 'utils/functions/migo'

import { useEffect } from 'react'

import {
  LeadHeader,
  LeadHeaderTitle,
  LeadInfoBody,
  LeadInfoBodyText,
  LeadInfoBodyPart,
  LeadInfoBodyItem,
  LeadInfoBodyItemInput,
  LeadInfoBodyItemSearch,
  LeadInfoBodyItemInputResult,
  LeadInfoBodyItemInputResultDni,
  LeadInfoBodyItemLarge,
  LeadSearch
} from '../leadEdit/styles'
import { IconSearch } from '../icons'

export const SearchDNI = ({ current, onSuccess, accounting = false }) => {
  const { storage, setItem, setItems } = useStorage({
    names: current.names,
    firstName: current.firstName,
    lastName: current.lastName,
    dni: current.dni,
    loadingSearch: false,
    errorMsg: ''
  })

  useEffect(() => {
    setItems({
      names: current.names,
      firstName: current.firstName || '',
      lastName: current.lastName || '',
      dni: current.dni || undefined
    })
  }, [current])

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSearch = async () => {
    try {
      setItem('loadingSearch', true)
      const { firstName, lastName } = await getNamesUser(storage.dni)
      setItems({
        firstName,
        lastName,
        loadingSearch: false,
        errorMsg: ''
      })
    } catch (error) {
      setItems({
        loadingSearch: false,
        errorMsg: (error.data && error.data.message) || 'Error'
      })
      console.error('error', error)
    }
  }

  return (
    <>
      <LeadHeader isSide accounting={accounting}>
        <LeadHeaderTitle accounting={accounting}>
          Buscar usuario
        </LeadHeaderTitle>
      </LeadHeader>
      <LeadInfoBody accounting={accounting}>
        <LeadInfoBodyText accounting={accounting}>
          Encuentra los nombres completos del lead, especifica el número de DNI,
          da click a la lupa y te devolveremos sus datos.
        </LeadInfoBodyText>
        <LeadInfoBodyPart accounting={accounting}>
          <LeadInfoBodyItem accounting={accounting}>
            <LeadInfoBodyItemInput
              placeholder='DNI del lead'
              name='dni'
              value={storage.dni}
              onChange={handleChange}
            />
            <LeadInfoBodyItemSearch onClick={handleSearch}>
              <IconSearch size='12px' color='#fff' />
            </LeadInfoBodyItemSearch>
          </LeadInfoBodyItem>
          <LeadInfoBodyItem accounting={accounting}>
            <LeadInfoBodyItemLarge accounting={accounting}>
              <LeadInfoBodyItemInputResultDni
                placeholder='Resultados de nombres'
                value={storage.firstName ? `${storage.firstName}` : undefined}
                disabled
                accounting={accounting}
              />
              <LeadInfoBodyItemInputResultDni
                placeholder='Resultados de apellidos'
                value={storage.lastName ? `${storage.lastName}` : undefined}
                disabled
                accounting={accounting}
              />
            </LeadInfoBodyItemLarge>
          </LeadInfoBodyItem>
        </LeadInfoBodyPart>
      </LeadInfoBody>
    </>
  )
}

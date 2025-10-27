import { useRouter } from 'next/router'
import {
  SearchTitle,
  SearchFilter,
  SearchFilterItem,
  SearchFilterItemTitle,
  SearchFilterItemInputs,
  SearchFilterItemInput,
  SearchFilterAction,
  SearchFilterActionButton
} from './styles'
import { useState } from 'react'

export const GeneralSearch = () => {
  const router = useRouter()

  const [firstNameLead, setFirstNameLead] = useState()
  const [lastNameLead, setLastNameLead] = useState()
  const [emailLead, setEmailLead] = useState()
  const [mobileLead, setMobileLead] = useState()
  const [firstNameUser, setFirstNameUser] = useState()
  const [lastNameUser, setLastNameUser] = useState()
  const [emailUser, setEmailUser] = useState()
  const [mobileUser, setMobileUser] = useState()
  const [disabled, setDisabled] = useState(false)

  const handleButton = () => {
    setDisabled(true)
    let value = ''
    if (firstNameLead || lastNameLead || emailLead || mobileLead || firstNameUser || lastNameUser || emailUser || mobileUser) {
      if (firstNameLead) { value = value + 'firstNameLead=' + firstNameLead + '&' }
      if (lastNameLead) { value = value + 'lastNameLead=' + lastNameLead + '&' }
      if (emailLead) { value = value + 'emailLead=' + emailLead + '&' }
      if (mobileLead) {
        const str = mobileLead.replace(/\s/g, '')
        const filter = mobileLead[0] === '+' ? str.substring(3, mobileLead.length) : mobileLead
        value = value + 'mobileLead=' + filter + '&'
      }
      if (firstNameUser) { value = value + 'firstNameUser=' + firstNameUser + '&' }
      if (lastNameUser) { value = value + 'lastNameUser=' + lastNameUser + '&' }
      if (emailUser) { value = value + 'emailUser=' + emailUser + '&' }
      if (mobileUser) {
        const str = mobileUser.replace(/\s/g, '')
        const filter = mobileUser[0] === '+' ? str.substring(3, mobileUser.length) : mobileUser
        value = value + 'mobileUser=' + filter + '&'
      }

      if (value) {
        value = value.slice(0, -1)
        router.push(`/search/general?${value}`)
      }
    }
  }
  return (
    <>
      <SearchTitle>Búsqueda General</SearchTitle>
      <SearchFilter>
        <SearchFilterItem>
          <SearchFilterItemTitle>Tratos</SearchFilterItemTitle>
          <SearchFilterItemInputs>
            <SearchFilterItemInput placeholder="Nombres del cliente" onChange={value => setFirstNameLead(value)} value={firstNameLead}/>
            <SearchFilterItemInput placeholder="Apellidos del cliente" onChange={value => setLastNameLead(value)} value={lastNameLead}/>
            <SearchFilterItemInput placeholder="Email del cliente" onChange={value => setEmailLead(value)} value={emailLead}/>
            <SearchFilterItemInput placeholder="Celular del cliente" onChange={value => setMobileLead(value)} value={mobileLead}/>
          </SearchFilterItemInputs>
        </SearchFilterItem>
        <SearchFilterItem>
          <SearchFilterItemTitle>Usuarios</SearchFilterItemTitle>
          <SearchFilterItemInputs>
            <SearchFilterItemInput placeholder="Nombres del usuario" onChange={value => setFirstNameUser(value)} value={firstNameUser}/>
            <SearchFilterItemInput placeholder="Apellidos del usuario" onChange={value => setLastNameUser(value)} value={lastNameUser}/>
            <SearchFilterItemInput placeholder="Email del usuario" onChange={value => setEmailUser(value)} value={emailUser}/>
            <SearchFilterItemInput placeholder="Celular del usuario" onChange={value => setMobileUser(value)} value={mobileUser}/>
          </SearchFilterItemInputs>
        </SearchFilterItem>
        <SearchFilterAction>
          <SearchFilterActionButton onClick={handleButton} disabled={disabled}>
            Buscar
          </SearchFilterActionButton>
        </SearchFilterAction>
        {disabled && <div>Espere...</div>}
      </SearchFilter>
      {/* <SearchDiv>
        <SearchDivIcon>
          <IconMagnifier />
        </SearchDivIcon>
        <SearchDivInput onChange={handleChange} onKeyDown={handleKeyUp}></SearchDivInput>
        <SearchDivButton onClick={handleButton}>Buscar</SearchDivButton>
      </SearchDiv> */}
    </>
  )
}

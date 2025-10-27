import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { ItemSearch } from './item'
import { IconMagnifier } from '../icons'
import {
  SearchTitle,
  ListSearchStyled,
  ListSearchStyledTitle,
  SearchFilter,
  SearchFilterItem,
  SearchFilterItemTitle,
  SearchFilterItemInputs,
  SearchFilterItemInput,
  SearchFilterAction,
  SearchFilterActionButton
} from './styles'
import { ItemSearchUser } from './itemUser'

export const ListGeneralSearch = ({ firstNameLead, lastNameLead, emailLead, mobileLead, firstNameUser, lastNameUser, emailUser, mobileUser, leads = [], users = [], disabled = false }) => {
  const router = useRouter()
  const [item, setItem] = useState('')

  const [firstNameLeadG, setFirstNameLeadG] = useState(firstNameLead)
  const [lastNameLeadG, setLastNameLeadG] = useState(lastNameLead)
  const [emailLeadG, setEmailLeadG] = useState(emailLead)
  const [mobileLeadG, setMobileLeadG] = useState(mobileLead)
  const [firstNameUserG, setFirstNameUserG] = useState(firstNameUser)
  const [lastNameUserG, setLastNameUserG] = useState(lastNameUser)
  const [emailUserG, setEmailUserG] = useState(emailUser)
  const [mobileUserG, setMobileUserG] = useState(mobileUser)

  const [band, setBand] = useState(disabled)

  useEffect(() => {
    if (leads || users) {
      setBand(disabled)
    }
  }, [leads || users])

  const handleChange = (e) => {
    setItem(e.target.value)
  }

  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      if (item) {
        const str = item.replace(/\s/g, '')
        const filter = str[0] === '+' ? str.substring(3, str.length) : str
        setItem(filter)
        router.push(`/search/general?value=${filter}`)
      }
    }
  }

  const handleButton = () => {
    let value = ''
    setBand(true)
    if (firstNameLeadG || lastNameLeadG || emailLeadG || mobileLeadG || firstNameUserG || lastNameUserG || emailUserG || mobileUserG) {
      if (firstNameLeadG) { value = value + 'firstNameLead=' + firstNameLeadG + '&' }
      if (lastNameLeadG) { value = value + 'lastNameLead=' + lastNameLeadG + '&' }
      if (emailLeadG) { value = value + 'emailLead=' + emailLeadG + '&' }
      if (mobileLeadG) {
        const str = mobileLeadG.replace(/\s/g, '')
        const filter = mobileLeadG[0] === '+' ? str.substring(3, mobileLeadG.length) : mobileLeadG
        value = value + 'mobileLead=' + filter + '&'
      }
      if (firstNameUserG) { value = value + 'firstNameUser=' + firstNameUserG + '&' }
      if (lastNameUserG) { value = value + 'lastNameUser=' + lastNameUserG + '&' }
      if (emailUserG) { value = value + 'emailUser=' + emailUserG + '&' }
      if (mobileUserG) {
        const str = mobileUserG.replace(/\s/g, '')
        const filter = mobileUserG[0] === '+' ? str.substring(3, mobileUserG.length) : mobileUserG
        value = value + 'mobileUser=' + filter + '&'
      }
    }
    if (value) {
      value = value.slice(0, -1)
      router.push(`/search/general?${value}`)
    } else {
      router.push('/search')
    }
  }

  return (
    <>
      <SearchTitle>Búsqueda general</SearchTitle>
      <SearchFilter>
        <SearchFilterItem>
          <SearchFilterItemTitle>Tratos</SearchFilterItemTitle>
          <SearchFilterItemInputs>
            <SearchFilterItemInput placeholder="Nombres del cliente" onChange={value => setFirstNameLeadG(value)} value={firstNameLeadG}/>
            <SearchFilterItemInput placeholder="Apellidos del cliente" onChange={value => setLastNameLeadG(value)} value={lastNameLeadG}/>
            <SearchFilterItemInput placeholder="Email del cliente" onChange={value => setEmailLeadG(value)} value={emailLeadG}/>
            <SearchFilterItemInput placeholder="Celular del cliente" onChange={value => setMobileLeadG(value)} value={mobileLeadG}/>
          </SearchFilterItemInputs>
        </SearchFilterItem>
        <SearchFilterItem>
          <SearchFilterItemTitle>Usuarios</SearchFilterItemTitle>
          <SearchFilterItemInputs>
            <SearchFilterItemInput placeholder="Nombres del usuario" onChange={value => setFirstNameUserG(value)} value={firstNameUserG}/>
            <SearchFilterItemInput placeholder="Apellidos del usuario" onChange={value => setLastNameUserG(value)} value={lastNameUserG}/>
            <SearchFilterItemInput placeholder="Email del usuario" onChange={value => setEmailUserG(value)} value={emailUserG}/>
            <SearchFilterItemInput placeholder="Celular del usuario" onChange={value => setMobileUserG(value)} value={mobileUserG}/>
          </SearchFilterItemInputs>
        </SearchFilterItem>
        <SearchFilterAction>
          <SearchFilterActionButton onClick={handleButton} disabled={band}>
            Buscar
          </SearchFilterActionButton>
        </SearchFilterAction>
        {band && <div>Espere...</div>}
      </SearchFilter>
      <br />
      <ListSearchStyledTitle>Tratos:</ListSearchStyledTitle>
      {leads.length
        ? <ListSearchStyled>
          {leads.map((item, idx) => (
            <ItemSearch key={idx} idx={idx} lead={item} general/>
          ))}
        </ListSearchStyled>
        : <ListSearchStyled>No se encontraton tratos!</ListSearchStyled>
      }
      <ListSearchStyledTitle>Usuarios:</ListSearchStyledTitle>
      {users.length
        ? <ListSearchStyled>
          {users.map((item, idx) => (
            <ItemSearchUser key={idx} idx={idx} user={item} general />
          ))}
        </ListSearchStyled>
        : <ListSearchStyled>No se encontraton usuarios!</ListSearchStyled>
      }
    </>
  )
}

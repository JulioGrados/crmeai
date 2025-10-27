import { IconUser, IconDown, IconSearch } from '../icons'

import { Container } from '../base'
import { InputHeader } from './inputHeader'
import { PipeItem } from './itemPipe'
import Link from 'next/link'

import {
  HeaderMain,
  HeaderContainer,
  HeaderLeft,
  HeaderRight,
  HeaderImg,
  HeaderSearch,
  HeaderIconSearch,
  HeaderMenuItem,
  HeaderMenuItemCircle,
  HeaderMenuItemTriangle,
  HeaderPipe,
  HeaderMenuShow,
  HeaderMenuDeploy,
  HeaderMenuText,
  HeaderMenuItemUsername,
  HeaderName,
  HeaderCenter
} from './styles'
import { useRouter } from 'next/router'
import { useSession } from '../../hooks/useSession'
import { NotificationsNews } from '../notification/listNews'
import { useEffect, useState } from 'react'
import { useProgress } from '../../hooks'
import { ProgressLeadAdd } from '../pipeSale/progressLeadAdd'
import { InputVoucher } from './inputVoucher'

export const Header = ({ isPipe = false, value = '', name, add = false, handleVoucher }) => {
  const [username, setUsername] = useState('asesor')
  const [activeMenu, setActiveMenu] = useState('')
  const { user, logout } = useSession()

  useEffect(() => {
    user && user.username && setUsername(user.username)
  }, [user])

  function handleClickMenu () {
    activeMenu === 'user' ? setActiveMenu('') : setActiveMenu('user')
  }

  return (
    <HeaderMain>
      <Container>
        <HeaderContainer>
          <HeaderName>{name}</HeaderName>
          {name === 'Tratos' && (
            <HeaderCenter>
              <HeaderSearch>
                <HeaderIconSearch>
                  <IconSearch />
                </HeaderIconSearch>
                <InputHeader info={value} />
              </HeaderSearch>
              {add && <ProgressLeadAdd />}
            </HeaderCenter>
          )}

          {name === 'Voucher' && (
            <HeaderCenter>
              <HeaderSearch>
                <HeaderIconSearch>
                  <IconSearch />
                </HeaderIconSearch>
                <InputVoucher info={value} handleVoucher={handleVoucher} />
              </HeaderSearch>
            </HeaderCenter>
          )}

          <HeaderRight>
            <HeaderMenuItem title='Notificaciones'>
              <NotificationsNews
                activeMenu={activeMenu}
                changeMenu={setActiveMenu}
              />
            </HeaderMenuItem>
            <HeaderMenuShow>
              <HeaderMenuItem onClick={handleClickMenu}>
                <HeaderMenuItemCircle title='Perfil'>
                  <IconUser />
                </HeaderMenuItemCircle>
                <HeaderMenuItemUsername>
                  {username}
                </HeaderMenuItemUsername>
                <HeaderMenuItemTriangle>
                  <IconDown />
                </HeaderMenuItemTriangle>
              </HeaderMenuItem>
              <HeaderMenuDeploy activeMenu={activeMenu}>
                <Link href='/perfil'>
                  <HeaderMenuText>Editar Perfil</HeaderMenuText>
                </Link>
                <Link href='/contraseña'>
                  <HeaderMenuText>Cambiar Contraseña</HeaderMenuText>
                </Link>
                <HeaderMenuText onClick={logout}>Cerrar Sesión</HeaderMenuText>
              </HeaderMenuDeploy>
            </HeaderMenuShow>
          </HeaderRight>
        </HeaderContainer>
      </Container>
    </HeaderMain>
  )
}

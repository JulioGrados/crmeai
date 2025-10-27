import {
  AsideMain,
  AsideContent,
  AsideContentTop,
  AsideFrame,
  AsideLogo,
  AsideList,
  AsideListLine
} from './styles'

import { PipeItem } from '../header/itemPipe'

import { useRouter } from 'next/router'

import Link from 'next/link'
import { useSession } from '../../hooks'
import { useEffect, useState } from 'react'

export const Aside = () => {
  const router = useRouter()
  const routes = router.pathname.split('/')
  const selected = routes[1]
  const [assessor, setAssessor] = useState(false)
  const [acounting, setAcounting] = useState(false)
  const { user } = useSession()

  useEffect(() => {
    if (user) {
      const { roles = [] } = user
      const searchAs = roles.includes('Asesor')
      const searchAc = roles.includes('Tesorero') || roles.includes('Administrador')
      setAssessor(searchAs)
      setAcounting(searchAc)
    }
  }, [user])

  return (
    <AsideMain>
      <AsideContent>
        <AsideContentTop>
          <Link href='/'>
            <AsideFrame>
              <AsideLogo src='/static/img/eai_iso.png' alt='EAI' />
            </AsideFrame>
          </Link>
          <AsideList>
            { assessor &&
              <PipeItem to='/tratos' id='tratos' current={selected} />
            }
            { acounting && (
              <PipeItem to='/contabilidad' id='contabilidad' current={selected}/>
            )}
            {/* <PipeItem to='/todos' id='todos' current={selected} /> */}
            <PipeItem to='/emails' id='emails' current={selected} />
            <PipeItem to='/whatsapps' id='whatsapps' current={selected} />
            <PipeItem to='/vouchers' id='vouchers' current={selected} />
            <PipeItem to='/ordenes' id='ordenes' current={selected} />
            <PipeItem to='/search' id='search' current={selected} />
          </AsideList>
        </AsideContentTop>
      </AsideContent>
    </AsideMain>
  )
}

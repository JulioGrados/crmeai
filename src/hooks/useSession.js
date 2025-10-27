import { useSelector, useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { session } from 'utils'

import { loginUser, logoutUser } from '../redux/reducers/auth'
import { payloadToData } from 'utils/functions/user'

import { connect, disconnect } from '../lib/socket'

export const useSession = () => {
  const state = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const router = useRouter()
  const login = async (username, password) => {
    const resp = await dispatch(loginUser(username, password))

    if (resp.success) {
      session.setCookie('jwt', resp.token)
      session.setCookie('user', JSON.stringify(resp.user))
      connect(resp.token)
    }
    return resp
  }

  const logout = async () => {
    const resp = await dispatch(logoutUser())
    if (resp.success) {
      session.removeCookie('jwt')
      session.removeCookie('user')
      router.push('/')
      disconnect()
    }
    return resp
  }

  const loggedUser = state.user ? payloadToData(state.user) : null

  return { ...state, loggedUser, login, logout }
}

import { useRouter } from 'next/router'

import { LoginForm } from '../../components'
import { useSession } from '../../hooks'

const Login = () => {
  const router = useRouter()
  const { login, loading, error } = useSession()

  const handleSubmit = async (username, password, callback) => {
    const { success } = await login(username, password)
    if (success) {
      router.push('/')
      callback()
    }
    return true
  }

  return <LoginForm loading={loading} error={error} onSubmit={handleSubmit} />
}

export default Login

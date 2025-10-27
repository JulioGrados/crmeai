import { IconInput } from './inputIcon'
import { LoginButton } from './styles'
import { useStorage } from '../../hooks'

import { IconUsername } from './iconUsername'
import { IconPassowrd } from './iconPassword'

export const LoginForm = ({
  defaultUsername,
  defaultPassword,
  onSubmit,
  error
}) => {
  const { storage, setItem, cleanStorage } = useStorage({
    username: defaultUsername || '',
    password: defaultPassword || ''
  })

  const { username, password } = storage

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleReset = () => {
    cleanStorage()
  }

  const handleSubmit = e => {
    e.preventDefault()
    onSubmit(username, password, handleReset)
  }

  return (
    <form onSubmit={handleSubmit}>
      <IconInput
        name='username'
        placeholder='Username'
        value={username}
        onChange={handleChange}
        icon={<IconUsername />}
      />
      <IconInput
        name='password'
        type='password'
        placeholder='Contraseña'
        value={password}
        onChange={handleChange}
        icon={<IconPassowrd />}
      />
      {error && <span>{error}</span>}
      <LoginButton type='submit'>Iniciar Sesión</LoginButton>
    </form>
  )
}

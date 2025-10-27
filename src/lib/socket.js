import io from 'socket.io-client'
import { server } from 'config'
import { getCookie } from 'utils/functions/session'

let uri = ''
if (server.env === 'development') {
  uri = server.localUrl
} else {
  uri = server.productionUrl
}

let socket
const jwt = getCookie('jwt')

if (jwt) {
  socket = io(uri, {
    query: {
      token: jwt
    }
  })
}

const connect = token => {
  if (socket) {
    return socket
  }
  socket = io(uri, {
    query: {
      token
    }
  })
  
  return socket
}

const disconnect = () => {
  socket && socket.close()
}

export { socket, connect, disconnect }

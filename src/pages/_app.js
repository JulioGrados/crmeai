import Script from 'next/script'
import { Provider } from 'react-redux'
import withRedux from 'next-redux-wrapper'
import { getCookie } from 'utils/functions/session'
import { initStore } from '../redux'

import { GlobalStyle } from '../styles/GlobalStyle'
import { themeColor } from '../styles/theme'
import { ThemeProvider } from 'styled-components'

import { socket } from '../lib/socket'

import { useEffect, useState } from 'react'

import moment from 'moment'
import { PopUp, PopUpCharge } from '../components'

moment.locale('es')

const MyApp = ({ Component, pageProps, store, currentUser }) => {
  const [data, setData] = useState('')
  const [dataCharge, setDataCharge] = useState('')

  useEffect(() => {
    if (socket) {
      socket.on('popup', deal => {
        setData(deal)
      })
      socket.on('popupcharge', deal => {
        setDataCharge(deal)
      })
    }
  }, [socket])

  useEffect(() => {
    if (currentUser) {
      const user = JSON.parse(decodeURI(currentUser).replace(/\%2C/g, ','))
      // console.log('user', user)
      if (user && user.zadarma && user.zadarma.token) {
        if (window) {
          if (window.addEventListener) {
            // console.log('user', user)
            window.addEventListener('load', function () {
              // eslint-disable-next-line no-undef
              zadarmaWidgetFn(user.zadarma.token, '343422-' + user.zadarma.annexed, 'square', 'es', true, { right: '0px', bottom: '0px' })
            }, false)
          } else if (window.attachEvent) {
            window.attachEvent('onload', function () {
              // eslint-disable-next-line no-undef
              zadarmaWidgetFn(user.zadarma.token, '343422-' + user.zadarma.annexed, 'square', 'es', true, { right: '0px', bottom: '0px' })
            })
          }
          // eslint-disable-next-line no-undef
          // zadarmaWidgetFn(user.zadarma.token, '343422-' + user.zadarma.annexed, 'square' /* square|rounded */, 'es', true, { right: '0px', bottom: '0px' })
        }
      }
    }
  }, [currentUser])

  return (
    <Provider store={store}>
      <ThemeProvider theme={themeColor}>
        <Component {...pageProps} />
        <GlobalStyle />
        {data && <PopUp deal={data} onSuccess={setData} exist={data.exist} />}
        {dataCharge && <PopUpCharge deal={dataCharge} onSuccess={setDataCharge} />}
        <Script
          src="https://my.zadarma.com/webphoneWebRTCWidget/v8/js/loader-phone-lib.js?sub_v=62"
          strategy="beforeInteractive"
        />
        <Script
          src="https://my.zadarma.com/webphoneWebRTCWidget/v8/js/loader-phone-fn.js?sub_v=62"
          strategy="beforeInteractive"
        />
      </ThemeProvider>
    </Provider>
  )
}

MyApp.getInitialProps = async ({ Component, ctx }) => {
  const jwt = getCookie('jwt', ctx.req)
  const currentUser = getCookie('user', ctx.req)
  if (jwt) {
    ctx.jwt = jwt
  }
  if (currentUser) {
    ctx.currentUser = JSON.parse(decodeURI(currentUser).replace(/\%2C/g, ','))
  }

  const pageProps = Component.getInitialProps
    ? await Component.getInitialProps(ctx)
    : {}
  return { pageProps, jwt, currentUser }
}

export default withRedux(initStore)(MyApp)

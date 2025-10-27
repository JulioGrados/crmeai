import Head from 'next/head'

export const HeadPage = ({ title }) => {
  return (
    <Head>
      <title>{title}</title>
      <link rel='shortcut icon' href='/static/img/favicon.png' />
      <meta name='viewport' content='initial-scale=1.0, width=device-width' />
    </Head>
  )
}

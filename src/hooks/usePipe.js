import { useRouter } from 'next/router'

export const usePipe = () => {
  const router = useRouter()
  const root = router.pathname.split('/')[1]
  const pipe = getPipe(root)

  return { root, pipe }
}

const getPipe = root => {
  switch (root) {
    case 'tratos':
      return 'deals'
    case 'todos':
      return 'deals'
    case 'contabilidad':
      return 'accounting'
    case 'cursos':
      return 'courses'
  }
}

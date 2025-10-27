import { IconBefore, IconAfter } from '../../icons'

import { PaginationStyled, PaginationItem, PaginationItemText } from './styles'

export const Pagination = ({ total, perPage = 10, current = 1, onChange }) => {
  const totalPages =
    total % perPage === 0 ? total / perPage : parseInt(total / perPage) + 1
  // const pages = Array.from(Array(totalPages).keys())
  console.log('totalPages', totalPages)
  if (totalPages === 1) {
    return null
  }

  return (
    <PaginationStyled>
      {current > 1 && <PaginationItem onClick={() => onChange(current - 1)}>
        <IconBefore size='12px' color='#676767' />
      </PaginationItem>}
      {/* {pages.map(item => (
        <PaginationItem
          onClick={() => onChange(item + 1)}
          selected={current === item + 1}
          key={item}
        >
          <PaginationItemText>{item + 1}</PaginationItemText>
        </PaginationItem>
      ))} */}
      {current < totalPages && <PaginationItem onClick={() => onChange(current + 1)}>
        <IconAfter size='12px' color='#00000040' />
      </PaginationItem>}
    </PaginationStyled>
  )
}

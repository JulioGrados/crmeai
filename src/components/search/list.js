import { ItemSearch } from './item'
import { SearchTitle, ListSearchStyled } from './styles'

export const ListSearch = ({ value, leads }) => {
  return (
    <>
      <SearchTitle>Búsqueda de "{value}"</SearchTitle>
      <ListSearchStyled>
        {leads.map(item => (
          <ItemSearch key={item._id} lead={item} />
        ))}
      </ListSearchStyled>
    </>
  )
}

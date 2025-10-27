import { TableStyled, TableHead, TableHeadTh, TableBodyTd } from './styles'

export const Table = ({ columns, dataSource }) => {
  const data = dataSource
  return (
    <>
      <TableStyled>
        <thead>
          <TableHead>
            {columns.map((column, idx) => (
              <TableHeadTh key={idx}>{column.title}</TableHeadTh>
            ))}
          </TableHead>
        </thead>
        <tbody>
          {data.map((row, i) => {
            return (
              <tr key={i}>
                {columns.map((column, idx) => {
                  return (
                    <TableBodyTd key={i + '-' + idx}>
                      {column.render
                        ? column.render(row[column.key], row)
                        : row[column.key]}
                    </TableBodyTd>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </TableStyled>
    </>
  )
}

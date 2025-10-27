import { TableStyled, TableHead, TableHeadTh, TableBodyTd } from './styles'
import { Pagination } from './pagination'
import { useState } from 'react'

export const Table = ({ columns, dataSource, pagination }) => {
  const [current, setCurrent] = useState(1)
  let data = dataSource
  if (pagination) {
    const perPage = pagination.perPage || 10
    data = dataSource.filter((item, idx) => {
      return item && idx >= (current - 1) * perPage && idx < current * perPage
    })
  }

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
      {pagination && (
        <Pagination
          {...pagination}
          total={dataSource.length}
          current={current}
          onChange={setCurrent}
        />
      )}
    </>
  )
}

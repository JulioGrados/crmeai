import { Item, Label } from './styles'

export const FormItem = ({ label, children, isInfoLead, row }) => (
  <Item isInfoLead={isInfoLead} row={row}>
    {label && <Label isInfoLead={isInfoLead}>{label}:</Label>}
    {children}
  </Item>
)

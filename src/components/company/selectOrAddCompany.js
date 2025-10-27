import { SelectCompany } from './selectCompany'
import { CompanyInfoAddText } from './styles'
import {
  StudentInfoBtns,
  StudentInfoBtnCancel,
  StudentInfoBtnSave,
  StudentInfoBtnSaveText
} from '../students/styles'
import { LeadInfoBody } from '../leadEdit/styles'
import { Spin } from '../base'
import { IconCompany } from '../icons'
import { useDeals } from '../../hooks'
import { useState } from 'react'
import { CompanyForm } from './form'
export const SelectOrAddCompany = ({ currentCompany, onSuccess }) => {
  const { loading, update, deal } = useDeals()
  const [company, setCompany] = useState(currentCompany)
  const [showAdd, changeShowAdd] = useState(false)

  const handleSubmit = async companyResp => {
    const resp = await update(deal._id, { company: companyResp || company })
    if (resp.success) {
      changeShowAdd(false)
      onSuccess()
    }
  }
  const handleDelete = async () => {
    const resp = await update(deal._id, { company: null })
    if (resp.success) {
      changeShowAdd(false)
      onSuccess()
    }
  }
  return (
    <>
      {!showAdd
        ? (
        <>
          <SelectCompany company={company} onChange={setCompany} />
          <CompanyInfoAddText onClick={() => changeShowAdd(true)}>
            {Object.keys(currentCompany).length > 0
              ? 'Editar empresa asignada'
              : 'Agregar nueva empresa'}
          </CompanyInfoAddText>

          <StudentInfoBtns>
            <StudentInfoBtnCancel onClick={onSuccess} type='button'>
              Cancelar
            </StudentInfoBtnCancel>
            <StudentInfoBtnSave
              disabled={loading || !company}
              onClick={() => handleSubmit()}
            >
              {loading && <Spin isCenter={false} />}
              <IconCompany size='12px' color='#fff' />
              <StudentInfoBtnSaveText>Editar</StudentInfoBtnSaveText>
            </StudentInfoBtnSave>
          </StudentInfoBtns>
        </>
          )
        : (
        <CompanyForm
          onSuccess={handleSubmit}
          company={currentCompany}
          onCancel={() => changeShowAdd(false)}
          onDelete={handleDelete}
        />
          )}
    </>
  )
}

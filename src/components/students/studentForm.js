import { useEffect, useState } from 'react'
import { dataToPayload } from 'utils/functions/user'
import { Form, Spin, Alert } from '../base'
import { useStorage, useLeads, useDeals } from '../../hooks'
import { FieldsUser } from '../leadEdit/fields'
import { LeadInfoBody } from '../leadEdit/styles'

import {
  StudentInfoTitle,
  StudentInfoBtns,
  StudentInfoBtnCancel,
  StudentInfoBtnSave,
  StudentInfoBtnSaveText
} from './styles'
import { IconUserLine } from '../icons'

export const StudentForm = ({ user, onSuccess, background, isStudent }) => {
  const { storage, setItem, setItems, cleanStorage, setStorage } = useStorage({})
  const { student, update, loading, error, reload } = useLeads()
  const { deal, ...dealFunc } = useDeals()
  const [disabled, setDisabled] = useState(false)

  useEffect(() => {
    if (user) {
      if (user.ref && user.ref.country) {
        user.country = user.ref.country
      }
      const copyUser = JSON.parse(JSON.stringify(user))
      setStorage(copyUser)
    } else {
      setStorage({})
    }
  }, [user])
  // console.log('user', user)
  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSelect = country => {
    setItems({
      country: country.name,
      mobileCode: country.callingCode
    })
  }

  const handleDocument = document => {
    setItem('document', document.value)
  }

  const handleSubmit = async () => {
    setDisabled(true)
    const dataUser = dataToPayload(storage)
    console.log('dataUser', dataUser)
    if (user && user._id) {
      const resp = await update(user._id, dataUser)
      console.log('resp', resp)
      if (resp.success) {
        const index = deal.students.findIndex(
          item => item.student && item.student.ref && item.student.ref._id === resp._id
        )
        if (index !== -1) {
          deal.students[index].student = {
            ...resp,
            ref: { ...resp }
          }
        }
        // console.log('deal', deal)
        const respUpdate = await dealFunc.update(deal._id, {
          students: deal.students
        })
        // console.log('respUpdate', respUpdate)
        if (respUpdate.success) {
          reload()
          cleanStorage()
          onSuccess && onSuccess()
          setDisabled(false)
        } else {
          setDisabled(false)
        }
      }
    } else {
      console.log('dataUser', dataUser)
      const resp = await student(dataUser)
      console.log('resp', resp)
      if (resp.success) {
        deal.students.push({
          student: {
            ...resp,
            ref: resp
          },
          courses: storage.courses
        })
        console.log('deal', deal)
        const respUpdate = await dealFunc.update(deal._id, {
          students: deal.students
        })
        console.log('respUpdate', respUpdate)
        if (respUpdate.success) {
          reload()
          cleanStorage()
          onSuccess && onSuccess()
          setDisabled(false)
        } else {
          setDisabled(false)
        }
      } else {
        setDisabled(false)
      }
    }
  }

  return (
    <LeadInfoBody background={background}>
      {isStudent && (
        <StudentInfoTitle>Editar información estudiante</StudentInfoTitle>
      )}
      <Form onSubmit={handleSubmit}>
        <FieldsUser storage={storage} onChange={handleChange} onSelect={handleSelect} onDocument={handleDocument} />

        {error && <Alert type='error'>{error}</Alert>}
        <StudentInfoBtns>
          <StudentInfoBtnCancel onClick={onSuccess} type='button'>
            Cancelar
          </StudentInfoBtnCancel>
          <StudentInfoBtnSave disabled={disabled} type='submit'>
            {disabled && <Spin isCenter={false} />}
            <IconUserLine color='#fff' />
            <StudentInfoBtnSaveText>Editar</StudentInfoBtnSaveText>
          </StudentInfoBtnSave>
        </StudentInfoBtns>
      </Form>
    </LeadInfoBody>
  )
}

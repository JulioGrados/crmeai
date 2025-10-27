import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import {
  getVouchers,
  editVoucher,
  addVoucher,
  reloadState,
  searchVoucher,
  getOnlyVoucher,
  addOrEditVoucher
} from '../redux/reducers/voucher'

import { socket } from '../lib/socket'

import { payloadToData } from 'utils/functions/voucher'

export const useVoucher = () => {
  const { list, temp, loading, error, current } = useSelector(
    state => state.voucher
  )
  const dispatch = useDispatch()

  useEffect(() => {
    if (list.length === 0 && loading === false) {
      dispatch(getVouchers({ query: { annular: false }, limit: 20 }))
    }

    socket.on('voucher', voucher => {
      // console.log('voucher', voucher)
      dispatch(addOrEditVoucher(voucher))
    })
  }, [])

  const catalog = async (params) => {
    return dispatch(getVouchers(params))
  }

  const update = async (id, data) => {
    return dispatch(editVoucher(id, data))
  }

  const create = async data => {
    return dispatch(addVoucher(data))
  }

  const reload = async () => {
    return dispatch(reloadState())
  }

  const detail = async (params) => {
    return dispatch(getOnlyVoucher(params))
  }

  const search = async text => {
    return dispatch(
      searchVoucher({
        query: {
          code: { $regex: text, $options: 'i' }
        }
      })
    )
  }
  const vouchers = list.map(item => payloadToData(item))

  return {
    vouchers,
    loading,
    update,
    create,
    error,
    current,
    reload,
    search,
    detail,
    catalog,
    temp
  }
}

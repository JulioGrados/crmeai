import { listCharge, createCharge, detailCharge, updateCharge } from 'utils/api/charge'

import {
  errorReducer,
  cleanReducer,
  loadingReducer,
  successReducer
} from 'utils/functions/reducers'

// const
const initialValue = {
  list: [],
  current: null,
  loading: false,
  loaded: false,
  error: '',
  showModal: false
}

const LOADING_GET_CHARGES = 'LOADING_GET_CHARGES'
const SUCCESS_GET_CHARGES = 'SUCCESS_GET_CHARGES'
const ERROR_GET_CHARGES = 'ERROR_GET_CHARGES'

const LOADING_ADD_CHARGE = 'LOADING_ADD_CHARGE'
const SUCCESS_ADD_CHARGE = 'SUCCESS_ADD_CHARGE'
const ERROR_ADD_CHARGE = 'ERROR_ADD_CHARGE'

const LOADING_GET_CHARGE = 'LOADING_GET_CHARGE'
const SUCCESS_GET_CHARGE = 'SUCCESS_GET_CHARGE'
const ERROR_GET_CHARGE = 'ERROR_GET_CHARGE'

const LOADING_EDIT_CHARGE = 'LOADING_EDIT_CHARGE'
const SUCCESS_EDIT_CHARGE = 'SUCCESS_EDIT_CHARGE'
const ERROR_EDIT_CHARGE = 'ERROR_EDIT_CHARGE'
const CHANGE_STATUS_MODAL = 'CHANGE_STATUS_MODAL'

const RELOAD_STATE = 'RELOAD_STATE'
const RELOAD_LIST_CHARGE = 'RELOAD_LIST_CHARGE'

const addChargesUser = (dealId, charges, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    list[index].charges = charges
  } else {
    list.push({ deal: dealId, charges })
  }
  return list
}

const addChargeUser = (dealId, charge, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    list[index].charges.unshift(charge)
  } else {
    list.push({ deal: dealId, charges: [charge] })
  }
  return list.slice()
}

const editChargeUser = (dealId, charge, list) => {
  try {
    const index = list.findIndex(item => item.deal === dealId)
    if (index !== -1) {
      const indexCharge = list[index].charges.findIndex(
        item => item._id === charge._id
      )
      if (indexCharge !== -1) {
        list[index].charges[indexCharge] = charge
      } else {
        list[index].charges.unshift(charge)
      }
    }
    return list.slice()
  } catch (error) {}
}

const editListUser = (dealId, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    list.splice(index, 1)
  }
  return list
}

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_CHARGES: {
      return loadingReducer(state)
    }
    case ERROR_GET_CHARGES: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_CHARGES: {
      return successReducer(state, {
        list: addChargesUser(action.dealId, action.payload, state.list),
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_CHARGE: {
      return loadingReducer(state)
    }
    case ERROR_ADD_CHARGE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_CHARGE: {
      return successReducer(state, {
        list: addChargeUser(action.dealId, action.payload, state.list),
        loading: true
      })
    }
    // DETAIL
    case LOADING_GET_CHARGE: {
      return loadingReducer(state)
    }
    case ERROR_GET_CHARGE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_CHARGE: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_CHARGE: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_CHARGE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_CHARGE: {
      return successReducer(state, {
        list: editChargeUser(action.dealId, action.payload, state.list),
        current: action.payload
      })
    }
    // MODAL
    case CHANGE_STATUS_MODAL: {
      return {
        ...state,
        showModal: action.payload.status,
        current: action.payload.call
      }
    }
    // RELOAD LIST
    case RELOAD_LIST_CHARGE: {
      return successReducer(state, {
        list: editListUser(action.dealId, state.list)
      })
    }
    // CLEAN
    case RELOAD_STATE: {
      return cleanReducer(state)
    }
    default:
      return state
  }
}

// actions
export const getCharges = (params, extra = {}) => {
  return {
    types: [LOADING_GET_CHARGES, SUCCESS_GET_CHARGES, ERROR_GET_CHARGES],
    promise: () => listCharge(params),
    ...extra
  }
}

export const addCharge = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_CHARGE, SUCCESS_ADD_CHARGE, ERROR_ADD_CHARGE],
    promise: () => createCharge(data),
    ...extra
  }
}

export const getCharge = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_CHARGE, SUCCESS_GET_CHARGE, ERROR_GET_CHARGE],
    promise: () => detailCharge(id, params),
    ...extra
  }
}

export const editCharge = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_CHARGE, SUCCESS_EDIT_CHARGE, ERROR_EDIT_CHARGE],
    promise: () => updateCharge(id, data),
    ...extra
  }
}

export const addOrEditCharge = charge => {
  return {
    type: SUCCESS_EDIT_CHARGE,
    payload: charge,
    dealId: charge.deal
  }
}

export const changeStatusModal = (status, charge) => {
  return {
    type: CHANGE_STATUS_MODAL,
    payload: {
      status,
      charge
    }
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

export const reloadList = deal => {
  return {
    type: RELOAD_LIST_CHARGE,
    dealId: deal
  }
}

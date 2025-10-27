import {
  listSales,
  createSale,
  detailSale,
  updateSale,
  removeSale,
  assessorSales,
  resetSaveSale
} from 'utils/api/sales'

import {
  errorReducer,
  cleanReducer,
  loadingReducer,
  successReducer,
  removeItem
} from 'utils/functions/reducers'

// const
const initialValue = {
  list: [],
  current: null,
  loading: false,
  loaded: false,
  error: ''
}

const LOADING_GET_SALES = 'LOADING_GET_SALES'
const SUCCESS_GET_SALES = 'SUCCESS_GET_SALES'
const ERROR_GET_SALES = 'ERROR_GET_SALES'

const LOADING_ADD_SALE = 'LOADING_ADD_SALE'
const SUCCESS_ADD_SALE = 'SUCCESS_ADD_SALE'
const ERROR_ADD_SALE = 'ERROR_ADD_SALE'

const LOADING_GET_SALE = 'LOADING_GET_SALE'
const SUCCESS_GET_SALE = 'SUCCESS_GET_SALE'
const ERROR_GET_SALE = 'ERROR_GET_SALE'

const LOADING_EDIT_SALE = 'LOADING_EDIT_SALE'
const SUCCESS_EDIT_SALE = 'SUCCESS_EDIT_SALE'
const ERROR_EDIT_SALE = 'ERROR_EDIT_SALE'

const LOADING_RESET_SALE = 'LOADING_RESET_SALE'
const SUCCESS_RESET_SALE = 'SUCCESS_RESET_SALE'
const ERROR_RESET_SALE = 'ERROR_RESET_SALE'

const LOADING_DELETE_SALE = 'LOADING_DELETE_SALE'
const SUCCESS_DELETE_SALE = 'SUCCESS_DELETE_SALE'
const ERROR_DELETE_SALE = 'ERROR_DELETE_SALE'

const RELOAD_STATE = 'RELOAD_STATE'

const EDIT_LOCAL_SALE = 'EDIT_LOCAL_SALE'

const RELOAD_LIST_SALE = 'RELOAD_LIST_SALE'

const addSalesUser = (userId, sales, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list[index].sales = sales
  } else {
    list.push({ user: userId, sales })
  }
  return list
}

const addSaleUser = (userId, sale, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list[index].sales.unshift(sale)
  } else {
    list.push({ user: userId, sales: [sale] })
  }
  return list.slice()
}

const editSaleUser = (userId, sale, list) => {
  const index = list.findIndex(item => item.user === userId)
  console.log('index Sale user', index)
  console.log('userId Sale user', userId)
  if (index !== -1) {
    const indexSale = list[index].sales.findIndex(item => item._id === sale._id)
    console.log('index !== -1')
    console.log('list add Sale', list)
    console.log('list[index] add Sale', list[index])
    if (indexSale !== -1) {
      list[index].sales[indexSale] = sale
      console.log('list[index] add Sale[indexSale]', list[index].sales[indexSale])
    }
  }
  return list.slice()
}

const editListUser = (userId, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list.splice(index, 1)
  }
  return list
}

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_SALES: {
      return loadingReducer(state)
    }
    case ERROR_GET_SALES: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_SALES: {
      return successReducer(state, {
        list: addSalesUser(action.userId, action.payload, state.list),
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_SALE: {
      return loadingReducer(state)
    }
    case ERROR_ADD_SALE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_SALE: {
      return successReducer(state, {
        list: addSaleUser(action.userId, action.payload, state.list)
      })
    }
    // DETAIL
    case LOADING_GET_SALE: {
      return loadingReducer(state)
    }
    case ERROR_GET_SALE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_SALE: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_SALE: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_SALE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_SALE: {
      return successReducer(state, {
        list: editSaleUser(action.userId, action.payload, state.list),
        current: action.payload
      })
    }
    // UPDATE LOCAL
    case EDIT_LOCAL_SALE: {
      return successReducer(state, {
        list: editSaleUser(action.userId, action.payload, state.list)
      })
    }
    // RESET
    case LOADING_RESET_SALE: {
      return loadingReducer(state)
    }
    case ERROR_RESET_SALE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_RESET_SALE: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_SALE: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_SALE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_SALE: {
      return successReducer(state, {
        list: removeItem(state.list, action.payload)
      })
    }
    case RELOAD_LIST_SALE: {
      return successReducer(state, {
        list: editListUser(action.userId, state.list)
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
export const getSales = (params, extra = {}) => {
  return {
    types: [LOADING_GET_SALES, SUCCESS_GET_SALES, ERROR_GET_SALES],
    promise: () => assessorSales(params),
    ...extra
  }
}

export const addSale = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_SALE, SUCCESS_ADD_SALE, ERROR_ADD_SALE],
    promise: () => createSale(data),
    ...extra
  }
}

export const getSale = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_SALE, SUCCESS_GET_SALE, ERROR_GET_SALE],
    promise: () => detailSale(id, params),
    ...extra
  }
}

export const editSale = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_SALE, SUCCESS_EDIT_SALE, ERROR_EDIT_SALE],
    promise: () => updateSale(id, data),
    ...extra
  }
}

export const editLocalSale = (sale, userId) => {
  return { type: EDIT_LOCAL_SALE, payload: sale, userId: userId }
}

export const resetSale = (data, extra = {}) => {
  return {
    types: [LOADING_RESET_SALE, SUCCESS_RESET_SALE, ERROR_RESET_SALE],
    promise: () => resetSaveSale(data),
    ...extra
  }
}

export const deleteSale = (id, extra = {}) => {
  return {
    types: [LOADING_DELETE_SALE, SUCCESS_DELETE_SALE, ERROR_DELETE_SALE],
    promise: () => removeSale(id),
    ...extra
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

export const reloadList = user => {
  return {
    type: RELOAD_LIST_SALE,
    userId: user
  }
}

import {
  listSends,
  createSend,
  detailSend,
  updateSend,
  removeSend
} from 'utils/api/send'

import { reducers } from 'utils'

const {
  errorReducer,
  cleanReducer,
  loadingReducer,
  successReducer,
  updateItem,
  removeItem
} = reducers

// const
const initialValue = {
  list: [],
  current: null,
  loading: false,
  loaded: false,
  error: ''
}

const LOADING_GET_SENDS = 'LOADING_GET_SENDS'
const SUCCESS_GET_SENDS = 'SUCCESS_GET_SENDS'
const ERROR_GET_SENDS = 'ERROR_GET_SENDS'

const LOADING_ADD_SEND = 'LOADING_ADD_SEND'
const SUCCESS_ADD_SEND = 'SUCCESS_ADD_SEND'
const ERROR_ADD_SEND = 'ERROR_ADD_SEND'

const LOADING_GET_SEND = 'LOADING_GET_SEND'
const SUCCESS_GET_SEND = 'SUCCESS_GET_SEND'
const ERROR_GET_SEND = 'ERROR_GET_SEND'

const LOADING_EDIT_SEND = 'LOADING_EDIT_SEND'
const SUCCESS_EDIT_SEND = 'SUCCESS_EDIT_SEND'
const ERROR_EDIT_SEND = 'ERROR_EDIT_SEND'

const LOADING_DELETE_SEND = 'LOADING_DELETE_SEND'
const SUCCESS_DELETE_SEND = 'SUCCESS_DELETE_SEND'
const ERROR_DELETE_SEND = 'ERROR_DELETE_SEND'

const RELOAD_STATE = 'RELOAD_STATE'

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_SENDS: {
      return loadingReducer(state)
    }
    case ERROR_GET_SENDS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_SENDS: {
      return successReducer(state, {
        list: action.payload,
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_SEND: {
      return loadingReducer(state)
    }
    case ERROR_ADD_SEND: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_SEND: {
      return successReducer(state, {
        list: state.loaded ? [action.payload, ...state.list] : []
      })
    }
    // DETAIL
    case LOADING_GET_SEND: {
      return loadingReducer(state)
    }
    case ERROR_GET_SEND: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_SEND: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_SEND: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_SEND: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_SEND: {
      return successReducer(state, {
        list: updateItem(state.list, action.payload),
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_SEND: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_SEND: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_SEND: {
      return successReducer(state, {
        list: removeItem(state.list, action.payload)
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
export const getSends = (params, extra = {}) => {
  return {
    types: [LOADING_GET_SENDS, SUCCESS_GET_SENDS, ERROR_GET_SENDS],
    promise: () => listSends(params),
    ...extra
  }
}

export const addSend = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_SEND, SUCCESS_ADD_SEND, ERROR_ADD_SEND],
    promise: () => createSend(data),
    ...extra
  }
}

export const getSend = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_SEND, SUCCESS_GET_SEND, ERROR_GET_SEND],
    promise: () => detailSend(id, params),
    ...extra
  }
}

export const editSend = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_SEND, SUCCESS_EDIT_SEND, ERROR_EDIT_SEND],
    promise: () => updateSend(id, data),
    ...extra
  }
}

export const deleteSend = (id, extra = {}) => {
  return {
    types: [
      LOADING_DELETE_SEND,
      SUCCESS_DELETE_SEND,
      ERROR_DELETE_SEND
    ],
    promise: () => removeSend(id),
    ...extra
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

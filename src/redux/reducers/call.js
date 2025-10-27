import { listCalls, createCall, detailCall, updateCall } from 'utils/api/calls'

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

const LOADING_GET_CALLS = 'LOADING_GET_CALLS'
const SUCCESS_GET_CALLS = 'SUCCESS_GET_CALLS'
const ERROR_GET_CALLS = 'ERROR_GET_CALLS'

const LOADING_ADD_CALL = 'LOADING_ADD_CALL'
const SUCCESS_ADD_CALL = 'SUCCESS_ADD_CALL'
const ERROR_ADD_CALL = 'ERROR_ADD_CALL'

const LOADING_GET_CALL = 'LOADING_GET_CALL'
const SUCCESS_GET_CALL = 'SUCCESS_GET_CALL'
const ERROR_GET_CALL = 'ERROR_GET_CALL'

const LOADING_EDIT_CALL = 'LOADING_EDIT_CALL'
const SUCCESS_EDIT_CALL = 'SUCCESS_EDIT_CALL'
const ERROR_EDIT_CALL = 'ERROR_EDIT_CALL'
const CHANGE_STATUS_MODAL = 'CHANGE_STATUS_MODAL'

const RELOAD_STATE = 'RELOAD_STATE'
const RELOAD_LIST_CALL = 'RELOAD_LIST_CALL'

const addCallsUser = (dealId, calls, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    list[index].calls = calls
  } else {
    list.push({ deal: dealId, calls })
  }
  return list
}

const addCallUser = (dealId, call, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    list[index].calls.unshift(call)
  } else {
    list.push({ deal: dealId, calls: [call] })
  }
  return list.slice()
}

const editCallUser = (dealId, call, list) => {
  try {
    const index = list.findIndex(item => item.deal === dealId)
    if (index !== -1) {
      const indexCall = list[index].calls.findIndex(
        item => item._id === call._id
      )
      if (indexCall !== -1) {
        list[index].calls[indexCall] = call
      } else {
        list[index].calls.unshift(call)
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
    case LOADING_GET_CALLS: {
      return loadingReducer(state)
    }
    case ERROR_GET_CALLS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_CALLS: {
      return successReducer(state, {
        list: addCallsUser(action.dealId, action.payload, state.list),
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_CALL: {
      return loadingReducer(state)
    }
    case ERROR_ADD_CALL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_CALL: {
      return successReducer(state, {
        list: addCallUser(action.dealId, action.payload, state.list)
      })
    }
    // DETAIL
    case LOADING_GET_CALL: {
      return loadingReducer(state)
    }
    case ERROR_GET_CALL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_CALL: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_CALL: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_CALL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_CALL: {
      return successReducer(state, {
        list: editCallUser(action.dealId, action.payload, state.list),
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
    case RELOAD_LIST_CALL: {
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
export const getCalls = (params, extra = {}) => {
  return {
    types: [LOADING_GET_CALLS, SUCCESS_GET_CALLS, ERROR_GET_CALLS],
    promise: () => listCalls(params),
    ...extra
  }
}

export const addCall = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_CALL, SUCCESS_ADD_CALL, ERROR_ADD_CALL],
    promise: () => createCall(data),
    ...extra
  }
}

export const getCall = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_CALL, SUCCESS_GET_CALL, ERROR_GET_CALL],
    promise: () => detailCall(id, params),
    ...extra
  }
}

export const editCall = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_CALL, SUCCESS_EDIT_CALL, ERROR_EDIT_CALL],
    promise: () => updateCall(id, data),
    ...extra
  }
}

export const addOrEditCall = call => {
  return {
    type: SUCCESS_EDIT_CALL,
    payload: call,
    dealId: call.deal
  }
}

export const changeStatusModal = (status, call) => {
  return {
    type: CHANGE_STATUS_MODAL,
    payload: {
      status,
      call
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
    type: RELOAD_LIST_CALL,
    dealId: deal
  }
}

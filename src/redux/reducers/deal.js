import {
  listDeals,
  assessorDeals,
  generalDeals,
  createDeal,
  detailDeal,
  updateDeal,
  updateWinner,
  enrolStudent,
  updateDealCourse
} from 'utils/api/deals'
import _ from 'lodash'

import {
  errorReducer,
  cleanReducer,
  loadingReducer,
  successReducer
} from 'utils/functions/reducers'

import { payloadToData } from 'utils/functions/deal'

const generateList = list => {
  try {
    const progressList = _(list)
      .groupBy('progress.ref')
      .map(function (items, progress) {
        return {
          progress,
          deals: items.map(i => ({ ...payloadToData(i), pipe: 'deals' }))
        }
      })
      .value()

    const progressPayment = _(list)
      .groupBy('progressPayment.ref')
      .map(function (items, progress) {
        return {
          progress,
          deals: items.map(i => ({ ...payloadToData(i), pipe: 'accounting' }))
        }
      })
      .value()

    return [...progressList, ...progressPayment]
  } catch (error) {
    console.error(error)
    return []
  }
}

const updateItemList = (item, list) => {
  try {
    const progress = item.progress
    const progressPayment = item.progressPayment
    if (progress) {
      const indexProgress = list.findIndex(
        itemP => itemP.progress === progress.ref
      )
      if (indexProgress === -1) {
        if (progress.ref) {
          list.push({
            progress: progress.ref,
            deals: [payloadToData(item)]
          })
          list = deleteItemProgress(list, item, progress)
        }
      } else {
        const index = list[indexProgress].deals.findIndex(
          deal => deal._id === item._id
        )
        if (index !== -1) {
          list[indexProgress].deals[index] = payloadToData(item)
          list[indexProgress].deals = sortLeads(list[indexProgress].deals)
        } else {
          try {
            list[indexProgress].deals.unshift(payloadToData(item))
            list[indexProgress].deals = sortLeads(list[indexProgress].deals)

            list = deleteItemProgress(list, item, progress)
          } catch (error) {
            console.error('err', error)
          }
        }
      }
    }
    if (progressPayment) {
      const indexProgress = list.findIndex(
        itemP => itemP.progress === progressPayment.ref
      )
      if (indexProgress === -1) {
        if (progressPayment.ref) {
          list.push({
            progress: progressPayment.ref,
            deals: [payloadToData(item)]
          })
          list = deleteItemProgressPayment(list, item, progressPayment)
        }
      } else {
        const index = list[indexProgress].deals.findIndex(
          deal => deal._id === item._id
        )

        if (index !== -1) {
          list[indexProgress].deals[index] = payloadToData(item)
          list[indexProgress].deals = sortLeads(list[indexProgress].deals)
        } else {
          try {
            list[indexProgress].deals.unshift(payloadToData(item))
            list[indexProgress].deals = sortLeads(list[indexProgress].deals)
            list = deleteItemProgressPayment(list, item, progressPayment)
          } catch (error) {
            console.error('err', error)
          }
        }
      }
    }
  } catch (error) {
    console.error(error)
  }
  return list.slice()
}

const deleteItemProgress = (list, item, progress) => {
  list.forEach(progressItem => {
    if (progressItem.progress !== progress.ref) {
      const indexItem = progressItem.deals.findIndex(
        deal => deal._id === item._id && item.status === 'Abierto'
      )
      if (indexItem !== -1) {
        progressItem.deals.splice(indexItem, 1)
      }
    }
  })

  return list
}

const deleteItemProgressPayment = (list, item, progress) => {
  list.forEach(progressItem => {
    if (progressItem.progress !== progress.ref) {
      const indexItem = progressItem.deals.findIndex(
        deal => deal._id === item._id && item.status === 'Ganado'
      )

      if (indexItem !== -1) {
        progressItem.deals.splice(indexItem, 1)
      }
    }
  })

  return list
}

const moveItem = (list, soruce, index, destination, newIndex) => {
  const idxSource = list.findIndex(
    itemP => itemP.progress === soruce || itemP.progressPayment === soruce
  )
  const idxDestination = list.findIndex(
    itemP =>
      itemP.progress === destination || itemP.progressPayment === destination
  )

  const item = list[idxSource].deals[index]

  if (idxSource !== -1) {
    list[idxSource].deals.splice(index, 1)
  }

  if (idxDestination !== -1) {
    list[idxDestination].deals.splice(newIndex, 0, item)
    list[idxDestination].deals = sortLeads(list[idxDestination].deals)
  }

  return list
}

const sortLeads = deals => {
  const delay = deals.filter(deal => deal.statusActivity === 'delay')
  const todo = deals.filter(deal => deal.statusActivity === 'todo')
  const done = deals.filter(deal => deal.statusActivity === 'done')
  return [...delay, ...todo, ...done]
}

// const
const initialValue = {
  list: [],
  temp: [],
  general: [],
  assessors: [],
  current: null,
  loading: false,
  loaded: false,
  error: ''
}

const LOADING_GET_DEALS = 'LOADING_GET_DEALS'
const SUCCESS_GET_DEALS = 'SUCCESS_GET_DEALS'
const ERROR_GET_DEALS = 'ERROR_GET_DEALS'
const SUCCESS_UPDATE_DEALS = 'SUCCESS_UPDATE_DEALS'

const LOADING_GET_DEALS_GENERAL = 'LOADING_GET_DEALS_GENERAL'
const SUCCESS_GET_DEALS_GENERAL = 'SUCCESS_GET_DEALS_GENERAL'
const ERROR_GET_DEALS_GENERAL = 'ERROR_GET_DEALS_GENERAL'

const LOADING_GET_ASSESSORS = 'LOADING_GET_ASSESSORS'
const SUCCESS_GET_ASSESSORS = 'SUCCESS_GET_ASSESSORS'
const ERROR_GET_ASSESSORS = 'ERROR_GET_ASSESSORS'

const LOADING_SEARCH_DEALS = 'LOADING_SEARCH_DEALS'
const SUCCESS_SEARCH_DEALS = 'SUCCESS_SEARCH_DEALS'
const ERROR_SEARCH_DEALS = 'ERROR_SEARCH_DEALS'

const LOADING_ADD_DEAL = 'LOADING_ADD_DEAL'
const SUCCESS_ADD_DEAL = 'SUCCESS_ADD_DEAL'
const ERROR_ADD_DEAL = 'ERROR_ADD_DEAL'

const LOADING_GET_DEAL = 'LOADING_GET_DEAL'
const SUCCESS_GET_DEAL = 'SUCCESS_GET_DEAL'
const ERROR_GET_DEAL = 'ERROR_GET_DEAL'

const LOADING_EDIT_DEAL = 'LOADING_EDIT_DEAL'
const SUCCESS_EDIT_DEAL = 'SUCCESS_EDIT_DEAL'
const ERROR_EDIT_DEAL = 'ERROR_EDIT_DEAL'

const LOADING_ENROL = 'LOADING_ENROL'
const SUCCESS_ENROL = 'SUCCESS_ENROL'
const ERROR_ENROL = 'ERROR_ENROL'

const ADD_CURRENT_DEAL = 'ADD_CURRENT_DEAL'
const DELETE_CURRENT = 'DELETE_CURRENT'

const RELOAD_STATE = 'RELOAD_STATE'

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // GENERAL
    case LOADING_GET_DEALS_GENERAL: {
      return loadingReducer(state)
    }
    case ERROR_GET_DEALS_GENERAL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_DEALS_GENERAL: {
      return successReducer(state, {
        general: generateList(action.payload),
        loaded: true
      })
    }

    // LIST
    case LOADING_GET_DEALS: {
      return loadingReducer(state)
    }
    case ERROR_GET_DEALS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_DEALS: {
      return successReducer(state, {
        list: generateList(action.payload),
        loaded: true
      })
    }
    case SUCCESS_UPDATE_DEALS: {
      return successReducer(state, {
        list: action.payload,
        loaded: true
      })
    }
    // ASSESORS
    case LOADING_GET_ASSESSORS: {
      return loadingReducer(state)
    }
    case ERROR_GET_ASSESSORS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_ASSESSORS: {
      return successReducer(state, {
        assessors: action.payload,
        loaded: true
      })
    }
    // SEARCH
    case LOADING_SEARCH_DEALS: {
      return loadingReducer(state)
    }
    case ERROR_SEARCH_DEALS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_SEARCH_DEALS: {
      return successReducer(state, {
        temp: action.payload
      })
    }
    // CREATE
    case LOADING_ADD_DEAL: {
      return loadingReducer(state)
    }
    case ERROR_ADD_DEAL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_DEAL: {
      return successReducer(state, {
        list: state.loaded ? updateItemList(action.payload, state.list) : [],
        loading: false,
        error: ''
      })
    }
    // DETAIL
    case LOADING_GET_DEAL: {
      return loadingReducer(state)
    }
    case ERROR_GET_DEAL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_DEAL: {
      return successReducer(state, {
        current: payloadToData(action.payload)
      })
    }
    // UPDATE
    case LOADING_EDIT_DEAL: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_DEAL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_DEAL: {
      return successReducer(state, {
        list: state.loaded ? updateItemList(action.payload, state.list) : [],
        current: payloadToData(action.payload)
      })
    }
    // ENROL
    case LOADING_ENROL: {
      return loadingReducer(state)
    }
    case ERROR_ENROL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ENROL: {
      return successReducer(state)
    }
    // CURRENT
    case ADD_CURRENT_DEAL: {
      return {
        ...state,
        current: action.payload
      }
    }
    case DELETE_CURRENT: {
      return {
        ...state,
        current: null
      }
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
export const getDeals = (params, extra = {}) => {
  return {
    types: [LOADING_GET_DEALS, SUCCESS_GET_DEALS, ERROR_GET_DEALS],
    promise: () => assessorDeals(params),
    ...extra
  }
}

export const getAccounting = (params, extra = {}) => {
  return {
    types: [LOADING_GET_DEALS, SUCCESS_GET_DEALS, ERROR_GET_DEALS],
    promise: () => listDeals(params),
    ...extra
  }
}

export const getDealsGeneral = (params, extra = {}) => {
  return {
    types: [LOADING_GET_DEALS_GENERAL, SUCCESS_GET_DEALS_GENERAL, ERROR_GET_DEALS_GENERAL],
    promise: () => generalDeals(params),
    ...extra
  }
}

export const getAssessors = (params, extra = {}) => {
  return {
    types: [LOADING_GET_ASSESSORS, SUCCESS_GET_ASSESSORS, ERROR_GET_ASSESSORS],
    promise: () => listDeals(params),
    ...extra
  }
}

export const addDeal = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_DEAL, SUCCESS_ADD_DEAL, ERROR_ADD_DEAL],
    promise: () => createDeal(data),
    ...extra
  }
}

export const addCurrent = deal => {
  // console.log('deal current', deal)
  return {
    type: ADD_CURRENT_DEAL,
    payload: deal
  }
}

export const deleteCurrent = () => {
  return {
    type: DELETE_CURRENT
  }
}

export const getDeal = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_DEAL, SUCCESS_GET_DEAL, ERROR_GET_DEAL],
    promise: () => detailDeal(id, params),
    ...extra
  }
}

export const editDeal = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_DEAL, SUCCESS_EDIT_DEAL, ERROR_EDIT_DEAL],
    promise: () => updateDeal(id, data),
    ...extra
  }
}

export const editDealCourse = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_DEAL, SUCCESS_EDIT_DEAL, ERROR_EDIT_DEAL],
    promise: () => updateDealCourse(id, data),
    ...extra
  }
}

export const winnerDeal = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_DEAL, SUCCESS_EDIT_DEAL, ERROR_EDIT_DEAL],
    promise: () => updateWinner(id, data),
    ...extra
  }
}

export const searchDeal = (params, extra = {}) => {
  return {
    types: [LOADING_SEARCH_DEALS, SUCCESS_SEARCH_DEALS, ERROR_SEARCH_DEALS],
    promise: () => listDeals(params),
    ...extra
  }
}

export const enrolDeal = (data, extra = {}) => {
  return {
    types: [LOADING_ENROL, SUCCESS_ENROL, ERROR_ENROL],
    promise: () => enrolStudent(data),
    ...extra
  }
}

export const addOrEditDeal = deal => {
  return {
    type: SUCCESS_EDIT_DEAL,
    payload: deal
  }
}

export const moveLead = (soruce, index, destination, newIndex) => (
  dispach,
  getState
) => {
  const state = getState()
  const list = state.deal.list

  const newList = moveItem(list, soruce, index, destination, newIndex)

  dispach({
    type: SUCCESS_UPDATE_DEALS,
    payload: newList
  })
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

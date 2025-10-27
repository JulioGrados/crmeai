import {
  listTimelines,
  createTimeline,
  detailTimeline,
  updateTimeline,
  removeTimeline
} from 'utils/api/timelines'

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

const LOADING_GET_TIMELINES = 'LOADING_GET_TIMELINES'
const SUCCESS_GET_TIMELINES = 'SUCCESS_GET_TIMELINES'
const ERROR_GET_TIMELINES = 'ERROR_GET_TIMELINES'

const LOADING_ADD_TIMELINE = 'LOADING_ADD_TIMELINE'
const SUCCESS_ADD_TIMELINE = 'SUCCESS_ADD_TIMELINE'
const ERROR_ADD_TIMELINE = 'ERROR_ADD_TIMELINE'

const LOADING_GET_TIMELINE = 'LOADING_GET_TIMELINE'
const SUCCESS_GET_TIMELINE = 'SUCCESS_GET_TIMELINE'
const ERROR_GET_TIMELINE = 'ERROR_GET_TIMELINE'

const LOADING_EDIT_TIMELINE = 'LOADING_EDIT_TIMELINE'
const SUCCESS_EDIT_TIMELINE = 'SUCCESS_EDIT_TIMELINE'
const ERROR_EDIT_TIMELINE = 'ERROR_EDIT_TIMELINE'

const LOADING_DELETE_TIMELINE = 'LOADING_DELETE_TIMELINE'
const SUCCESS_DELETE_TIMELINE = 'SUCCESS_DELETE_TIMELINE'
const ERROR_DELETE_TIMELINE = 'ERROR_DELETE_TIMELINE'

const RELOAD_STATE = 'RELOAD_STATE'
const RELOAD_LIST_TIMELINE = 'RELOAD_LIST_TIMELINE'

const addTimelinesUser = (dealId, timelines, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    list[index].timelines = timelines
  } else {
    list.push({ deal: dealId, timelines })
  }
  return list
}

const addTimelineUser = (dealId, timeline, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    list[index].timelines.unshift(timeline)
  } else {
    list.push({ deal: dealId, timelines: [timeline] })
  }
  return list.slice()
}

const editTimelineUser = (dealId, timeline, list) => {
  const index = list.findIndex(item => item.deal === dealId)
  if (index !== -1) {
    const indexTimeline = list[index].timelines.findIndex(
      item => item._id === timeline._id
    )
    if (indexTimeline !== -1) {
      list[index].timelines[indexTimeline] = timeline
    } else {
      list[index].timelines.unshift(timeline)
    }
  }
  return list.slice()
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
    case LOADING_GET_TIMELINES: {
      return loadingReducer(state)
    }
    case ERROR_GET_TIMELINES: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_TIMELINES: {
      return successReducer(state, {
        list: addTimelinesUser(action.dealId, action.payload, state.list),
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_TIMELINE: {
      return loadingReducer(state)
    }
    case ERROR_ADD_TIMELINE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_TIMELINE: {
      return successReducer(state, {
        list: addTimelineUser(action.dealId, action.payload, state.list)
      })
    }
    // DETAIL
    case LOADING_GET_TIMELINE: {
      return loadingReducer(state)
    }
    case ERROR_GET_TIMELINE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_TIMELINE: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_TIMELINE: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_TIMELINE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_TIMELINE: {
      return successReducer(state, {
        list: editTimelineUser(action.dealId, action.payload, state.list),
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_TIMELINE: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_TIMELINE: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_TIMELINE: {
      return successReducer(state, {
        list: removeItem(state.list, action.payload)
      })
    }
    // RELOAD LIST
    case RELOAD_LIST_TIMELINE: {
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
export const getTimelines = (params, extra = {}) => {
  return {
    types: [LOADING_GET_TIMELINES, SUCCESS_GET_TIMELINES, ERROR_GET_TIMELINES],
    promise: () => listTimelines(params),
    ...extra
  }
}

export const addTimeline = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_TIMELINE, SUCCESS_ADD_TIMELINE, ERROR_ADD_TIMELINE],
    promise: () => createTimeline(data),
    ...extra
  }
}

export const getTimeline = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_TIMELINE, SUCCESS_GET_TIMELINE, ERROR_GET_TIMELINE],
    promise: () => detailTimeline(id, params),
    ...extra
  }
}

export const editTimeline = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_TIMELINE, SUCCESS_EDIT_TIMELINE, ERROR_EDIT_TIMELINE],
    promise: () => updateTimeline(id, data),
    ...extra
  }
}

export const deleteTimeline = (id, extra = {}) => {
  return {
    types: [
      LOADING_DELETE_TIMELINE,
      SUCCESS_DELETE_TIMELINE,
      ERROR_DELETE_TIMELINE
    ],
    promise: () => removeTimeline(id),
    ...extra
  }
}

export const addOrEditTimeline = timeline => {
  return {
    type: SUCCESS_EDIT_TIMELINE,
    payload: timeline,
    dealId: timeline.deal._id || timeline.deal
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

export const reloadList = deal => {
  return {
    type: RELOAD_LIST_TIMELINE,
    dealId: deal
  }
}

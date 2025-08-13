import { MutationTree, ActionTree } from 'vuex'

interface ExampleState {
  example: string
}

const Types = {
  SET_EXAMPLE_TEXT: 'SET_EXAMPLE_TEXT'
}

const state: ExampleState = {
  example: 'test example'
}

const actions: ActionTree<ExampleState, any> = {
  setExampleText({ commit }, params) {
    commit(Types.SET_EXAMPLE_TEXT, params)
  }
}

const mutations: MutationTree<ExampleState> = {
  [Types.SET_EXAMPLE_TEXT](state, val) {
    state.example = val
  }
}

export default {
  namespaced: true,
  state,
  actions,
  mutations
}

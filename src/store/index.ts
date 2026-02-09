import { configureStore } from '@reduxjs/toolkit'

export default configureStore({
    reducer: {
        list: (state = {todos: []}, action) => {
            switch (action.type) {
                case 'ADD_TODO': {
                    return {...state, todos: [...state.todos, action.payload]};  // an immutable state
                }
                case 'REMOVE_TODO': {
                    return {
                        ...state,
                        todos: state.todos.filter((todo: any) => todo.id !== action.payload), // delete by id
                    };
                }
                case 'CHANGE_TODOS': {
                    return {
                        ...state, // add the remaining fields
                        todos: action.payload,
                    };
                }
                default:
                    return state;
            }
        }
    }
})

import { createStore, applyMiddleware } from "redux";
import pkgLogger from "redux-logger";
const { createLogger } = pkgLogger;

// ✅ Correct & safe way to import redux-thunk in ESM
import * as thunkPkg from "redux-thunk";
const thunk = thunkPkg.default || thunkPkg.thunk || thunkPkg;

import axios from "axios";

// 1️⃣ Logger middleware
const logger = createLogger();

// 2️⃣ Action type constants
const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";
const INCREMENT_BY_AMOUNT = "INCREMENT_BY_AMOUNT";
const DECREMENT_BY_AMOUNT = "DECREMENT_BY_AMOUNT";

const GET_USER_REQUEST = "GET_USER_REQUEST";
const GET_USER_SUCCESS = "GET_USER_SUCCESS";
const GET_USER_FAILURE = "GET_USER_FAILURE";

// 3️⃣ Action creators
const increment = () => ({ type: INCREMENT });
const decrement = () => ({ type: DECREMENT });
const incrementByAmount = (amount) => ({
  type: INCREMENT_BY_AMOUNT,
  payload: amount,
});
const decrementByAmount = (amount) => ({
  type: DECREMENT_BY_AMOUNT,
  payload: amount,
});

// ✅ Thunk action (Axios version)
const getUser = (id) => {
  return async (dispatch) => {
    dispatch({ type: GET_USER_REQUEST });

    try {
      const response = await axios.get(`http://localhost:3000/accounts/${id}`);
      dispatch({ type: GET_USER_SUCCESS, payload: response.data });
    } catch (error) {
      dispatch({ type: GET_USER_FAILURE, payload: error.message });
    }
  };
};

// 4️⃣ Initial state
const initialState = {
  count: 0,
  user: null,
  loading: false,
  error: null,
};

// 5️⃣ Reducer
function counterReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, count: state.count + 1 };

    case DECREMENT:
      return { ...state, count: state.count - 1 };

    case INCREMENT_BY_AMOUNT:
      return { ...state, count: state.count + action.payload };

    case DECREMENT_BY_AMOUNT:
      return { ...state, count: state.count - action.payload };

    case GET_USER_REQUEST:
      return { ...state, loading: true, error: null };

    case GET_USER_SUCCESS:
      return { ...state, loading: false, user: action.payload };

    case GET_USER_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

// 6️⃣ Store
const loggerMiddleware = applyMiddleware(thunk, logger);
const store = createStore(counterReducer, loggerMiddleware);

// 7️⃣ Dispatch test actions
store.dispatch(increment());
store.dispatch(decrement());
store.dispatch(incrementByAmount(5));
store.dispatch(decrementByAmount(3));

// 🔥 API CALL USING AXIOS
store.dispatch(getUser(5)); // This will fetch account with id 5


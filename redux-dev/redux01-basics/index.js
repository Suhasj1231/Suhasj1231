import { createStore, applyMiddleware } from "redux";
import pkg from "redux-logger";
const { createLogger } = pkg;

// 1️⃣ Logger middleware
const logger = createLogger();

// 2️⃣ Action type constants
const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";
const INCREMENT_BY_AMOUNT = "INCREMENT_BY_AMOUNT";
const DECREMENT_BY_AMOUNT = "DECREMENT_BY_AMOUNT";

// 3️⃣ Action creators
const increment = () => ({ type: INCREMENT });
const decrement = () => ({ type: DECREMENT });
const incrementByAmount = (amount) => ({ type: INCREMENT_BY_AMOUNT, payload: amount });
const decrementByAmount = (amount) => ({ type: DECREMENT_BY_AMOUNT, payload: amount });

// 4️⃣ Initial state
const initialState = { count: 0 };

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
    default:
      return state;
  }
}

// 6️⃣ Create store with middleware
const store = createStore(counterReducer, applyMiddleware(logger));

// 7️⃣ Dispatch actions to test
store.dispatch(increment());             // count +1
store.dispatch(decrement());             // count -1
store.dispatch(incrementByAmount(5));    // count +5
store.dispatch(decrementByAmount(3));    // count -3












// import { createStore, applyMiddleware } from "redux";
// import pkg from "redux-logger";
// const { createLogger } = pkg;

// const logger = createLogger();

// const initialState = { count: 0 };

// function counterReducer(state = initialState, action) {
//   switch (action.type) {
//     case "INCREMENT":
//       return { ...state, count: state.count + 1 };

//     case "DECREMENT":
//       return { ...state, count: state.count - 1 };

//     case "INCREMENT_BY_AMOUNT":
//       return { ...state, count: state.count + action.payload };

//     default:
//       return state;
//   }
// }

// const store = createStore(counterReducer, applyMiddleware(logger));

// setInterval(() => {
//   store.dispatch({ type: "INCREMENT" });

// // store.dispatch({ type: "DECREMENT" });

// // store.dispatch({ 
// //   type: "INCREMENT_BY_AMOUNT", 
// //   payload: 5 
// // });
// }, 4000);



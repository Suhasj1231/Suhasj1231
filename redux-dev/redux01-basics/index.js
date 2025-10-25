// console.log('hello suhas!!');

import { createStore } from "redux";

// 1️⃣ Reducer
const counterReducer = (state = 0, action) => {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;
    case "DECREMENT":
      return state - 1;
    default:
      return state;
  }
};

// 2️⃣ Create Store
const store = createStore(counterReducer);

// 3️⃣ getState()
console.log("Initial State:", store.getState());

// 4️⃣ subscribe() - listen to every update
store.subscribe(() => {
  console.log("State changed:", store.getState());
});

// 5️⃣ dispatch() - send actions to update state
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "DECREMENT" });


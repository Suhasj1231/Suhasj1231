### **Redux**
Redux is a **state management library** for JavaScript apps, most commonly used with React. It helps you **store and manage all your app’s state in a single place** so that different parts of your app can access and update it consistently.

Think of Redux as a **central brain for your app’s data**:

- Instead of components keeping their own state scattered everywhere (`useState` in React), Redux keeps it all in **one global store**.
    
- Components can **read the state** from this store or **send updates** to it.
    
- This makes your app more predictable and easier to debug.


### **Core Principles of Redux**

1. **Single Source of Truth** – The entire app state lives in **one store object**.
    
2. **State is Read-Only** – You **never directly mutate the state**; you send actions describing what should change.
    
3. **Changes are Made with Pure Functions** – Reducers are pure functions that take the current state + an action → return new state.


[[immutability of state in redux]]



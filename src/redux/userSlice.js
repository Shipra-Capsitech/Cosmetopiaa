//Manage counter state and actions.

import {createSlice} from '@redux/toolkit';

const initalState={
    user:null,
};

const userSlice = createSlice({
    name:"user",
    initalState,


  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },

    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;

export default userSlice.reducer;

// - user: null – Initially, no user is logged in.
//setUser – Stores user details.
//clearUser – Removes user details during logout.
// action.payload – Contains the user data sent to Redux.
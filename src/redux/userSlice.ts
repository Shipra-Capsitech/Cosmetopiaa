//Manage counter state and actions.

import {createSlice,  type PayloadAction} from '@reduxjs/toolkit'

interface User {
  id: string;
  name: string;
  email: string;
  role:  string;
}
interface UserState {
  user: User | null;
}

const initialState: UserState = {
  user: null,
};


const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // 4. Type the action payload with PayloadAction
     setUser: (state: UserState, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    clearUser: (state: UserState) => {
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
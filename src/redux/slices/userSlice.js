import { createSlice } from '@reduxjs/toolkit';
import { readLocal } from '../storage.js';

const userSlice = createSlice({
  name: 'user',
  initialState: readLocal('evergreen-user', null),
  reducers: {
    setUser(_state, action) { return action.payload; }
  }
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;

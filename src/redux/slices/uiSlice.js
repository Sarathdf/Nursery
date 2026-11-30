import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { search: '', notice: '' },
  reducers: {
    setSearch(state, action) { state.search = action.payload; },
    setNotice(state, action) { state.notice = action.payload; }
  }
});

export const { setSearch, setNotice } = uiSlice.actions;
export default uiSlice.reducer;

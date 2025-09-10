import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    { id: 1, name: "Іван", email: "ivan@example.com" },
    { id: 2, name: "Марія", email: "maria@example.com" },
    { id: 3, name: "Петро", email: "petro@example.com" },
    { id: 4, name: "Олена", email: "olena@example.com" },
  ],
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {}, // У цьому завданні редюсери не потрібні, але вони необхідні для зміни стану
});

export const { actions, reducer } = userSlice;

export default reducer;

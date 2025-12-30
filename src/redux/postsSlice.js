import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPosts = createAsyncThunk(
   "posts/fetch",async () => {
    const res = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );
    return res.data;
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    allPosts: [],
    loading: true,
  },
  reducers: {
    removePost: (state, action) => {
      state.allPosts = state.allPosts.filter(
        post => post.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPosts.fulfilled, (state, action) => {
      state.allPosts = action.payload;
      state.loading = false;
    });
  },
});

export const { removePost } = postsSlice.actions;
export default postsSlice.reducer;

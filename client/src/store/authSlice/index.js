// // const {createSlice } = require('@reduxjs/toolkit');
// import {createAsyncThunk, createSlice } from '@reduxjs/toolkit' 
// import axios from 'axios';
// const initialState = {
//     isAuthenticated : false,
//     isLoading : true,
//     // isLoading : false,       if i put false the next page if i navigate /shop/listing it will not go it will make as false and return back to /shop/home
//     user : null
// };

// export const registerUser = createAsyncThunk( "/auth/register",

//     async(formData) => {
//         const response = await axios.post('http://localhost:5000/api/auth/register',formData,
//             {
//                 withCredentials : true,
//             }
//         );
//         return response.data;
//     }
// );

// export const loginUser = createAsyncThunk("/auth/login",

//     async(formData) => {
//         console.log(formData);
//         const response = await axios.post('http://localhost:5000/api/auth/login',formData,
//             {
//                 withCredentials : true,
//             }
//         );
//         console.log("Response Data:", response.data);
//         return response.data;
        
//     }
// );

// export const logoutUser = createAsyncThunk(
//     "/auth/logout",  
//     async () => {
//       const response = await axios.post(
//         "http://localhost:5000/api/auth/logout",
//         {},
//         {
//           withCredentials: true,
//         }
//       );
  
//       return response.data;
//     }
//   );

// export const checkAuth = createAsyncThunk( "/auth/checkauth",

//     async() => {
//         const response = await axios.get('http://localhost:5000/api/auth/check-auth',
//         {
//             withCredentials : true,
//             headers: {
//                 'cache-control' : 'no-store, no-cache, must-revalidate,proxy-revalidate',
//                 // Expires : '0'
//             }
//         } 

//         );
//         return response.data;
//     }
// );

// const authSlice = createSlice({
//       name : 'auth',
//       initialState,
//       reducers : {
//         setUser:(state,action) =>{},
//     },  

//     extraReducers: (builder)=> {
//         builder
//         // register
//         .addCase(registerUser.pending,(state) => {
//             state.isLoading = true ;
//         }).addCase(registerUser.fulfilled,(state,action) => {
//             state.isLoading=false;
//             state.user = null;
//             state.isAuthenticated = false;
//         }).addCase(registerUser.rejected,(state,action) => {
//             state.isLoading=false;
//             state.user = null;
//             state.isAuthenticated = false;
//         })    
//         // login
//         .addCase(loginUser.pending,(state) => {
//             state.isLoading = true ;
//         })
//         .addCase(loginUser.fulfilled,(state, action) => {
//             console.log(action);
            
//             state.isLoading = false;
//             state.user = action.payload.success?action.payload.user:null;
//             state.isAuthenticated = action.payload.success;
//         }).addCase(loginUser.rejected,(state,action) => {
//             state.isLoading = false;
//           state.user = null;
//           state.isAuthenticated = false;
//         })
 
//         .addCase(checkAuth.pending, (state) => {
//             state.isLoading = true;
//           })
//           .addCase(checkAuth.fulfilled, (state, action) => {
//             state.isLoading = false;
//             state.user = action.payload.success ? action.payload.user : null;
//             state.isAuthenticated = action.payload.success;
//           })
//           .addCase(checkAuth.rejected, (state, action) => {
//             state.isLoading = false;
//             state.user = null;
//             state.isAuthenticated = false;
//           })
//           .addCase(logoutUser.fulfilled, (state, action) => {
//             state.isLoading = false;
//             state.user = null;
//             state.isAuthenticated = false;
//           });
//     }
// });
// ////                      THIS STATEMENT CAUSED THE ERROR FOR LOGIN 
// //         .addCase(loginUser.fulfilled,(state, action) => {
// //             console.log(action);
            
// //             state.isLoading = false;
// //             state.user = action.payload.success?null:action.payload.user;
// //             state.isAuthenticated = true;
// //         }).addCase(loginUser.rejected,(state,action) => {
// //             state.isLoading = false;
// //           state.user = null;
// //           state.isAuthenticated = false;
// //         })
// //     }
// // });


       
// export const {setUser} = authSlice.actions;
// export default authSlice.reducer;


import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isAuthenticated: false,
  isLoading: true,
  user: null,
};

export const registerUser = createAsyncThunk(
  "/auth/register",

  async (formData) => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      formData,
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);

export const loginUser = createAsyncThunk(
  "/auth/login",

  async (formData) => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      formData,
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);

export const logoutUser = createAsyncThunk(
  "/auth/logout",

  async () => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/logout",
      {},
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);

export const checkAuth = createAsyncThunk(
  "/auth/checkauth",

  async () => {
    const response = await axios.get(
      "http://localhost:5000/api/auth/check-auth",
      {
        withCredentials: true,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );

    return response.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log(action);

        state.isLoading = false;
        state.user = action.payload.success ? action.payload.user : null;
        state.isAuthenticated = action.payload.success;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(checkAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.success ? action.payload.user : null;
        state.isAuthenticated = action.payload.success;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;



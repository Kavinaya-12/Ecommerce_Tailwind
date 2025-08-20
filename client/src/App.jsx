// import { Route, Routes } from "react-router-dom";
// import AuthLayout from "./components/auth/Layout";                                                                                              
// import AuthLogin from "./pages/auth/login";
// import AuthRegister from "./pages/auth/register";
// import AdminLayout from "./components/admin-view/Layout";
// import AdminDashboard from "./pages/admin-view/dashboard";
// import AdminProducts from "./pages/admin-view/products";
// import AdminOrders from "./pages/admin-view/orders";
// import AdminFeatures from "./pages/admin-view/features";
// import ShoppingLayout from "./components/Shopping-view/Layout";
// import Notfound from "./pages/notfound";
// import Shoppingaccount from "./pages/Shopping-view/account";
// import Shoppingcheckout from "./pages/Shopping-view/checkout";
// import Shoppinghome from "./pages/Shopping-view/home";
// import Shoppinglisting from "./pages/Shopping-view/listing";
// import CheckAuth from "./components/common/check-auth";
// import UnauthPage from "./pages/unauth-page";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect } from "react";
// import { checkAuth } from "./store/authSlice";
// import { Skeleton } from "./components/ui/skeleton"

// function App() {
// // // dummy data
// //   const isAuthenticated = false;
// //   const user = null;
// //   // {
// //   //   name:"kavi",y
// //   //   role:"user"
// //   // }; 



//   const {user,isAuthenticated,isLoading } = useSelector(state => state.auth);
//   // this is for preventing refresh logics on login page from this line to 
//   const  dispatch = useDispatch();
//   useEffect(()=> {
// dispatch(checkAuth())
//   },[dispatch])

// if(isLoading) return <Skeleton className="w-[800px] bg-black h-[600px]" />


// console.log(isLoading,user);


//   return (
//     // <div className="flex flex-col overflow-hidden bg-white">
//     <div className="flex flex-col overflow-hidden bg-white ">
//       {/* Common components */}
//       {/* Routes is used for switching between pages */}
//       <Routes>
//         {/* Parent route for auth */}
//         {/* Authentication related pages */}
    
//         <Route path="/auth" element={
//           <CheckAuth isAuthenticated={isAuthenticated} user={user}>
//           <AuthLayout />     </CheckAuth> }>
//           {/* Child routes for login and register */}
//           <Route path="login" element={<AuthLogin />} />             
//           <Route path="register" element={<AuthRegister />} />    
//         </Route>
//         {/* ADMN Related pages */}
//         <Route
//     path="/admin"
//     element={
//       <CheckAuth isAuthenticated={isAuthenticated} user={user}>
//         <AdminLayout />
//       </CheckAuth>
//     }
//   >
//     <Route path="dashboard" element={<AdminDashboard />} />
//     <Route path="products" element={<AdminProducts />} />
//     <Route path="orders" element={<AdminOrders />} />
//     <Route path="features" element={<AdminFeatures />} />
//   </Route>

//         {/* related pages to the shopping */}
//         <Route
//     path="/shop"
//     element={
//       <CheckAuth isAuthenticated={isAuthenticated} user={user}>
//         <ShoppingLayout />
//       </CheckAuth>
//     }
//   >
//     <Route path="account" element={<Shoppingaccount />} />
//     <Route path="checkout" element={<Shoppingcheckout />} />
//     <Route path="home" element={<Shoppinghome />} />
//     <Route path="listing" element={<Shoppinglisting />} />
//   </Route>


//         <Route path="/unauth-page" element={<UnauthPage/>}/>
//         <Route path="*" element={<Notfound/>}/>

//       </Routes>
//     </div>
//   );
// }

// export default App;


import { Route, Routes } from "react-router-dom";
import AuthLayout from "./components/auth/layout";
import AuthLogin from "./pages/auth/login";
import AuthRegister from "./pages/auth/register";
import AdminLayout from "./components/admin-view/layout";
import AdminDashboard from "./pages/admin-view/dashboard";
import AdminProducts from "./pages/admin-view/products";
import AdminOrders from "./pages/admin-view/orders";
import AdminFeatures from "./pages/admin-view/features";
import ShoppingLayout from "./components/shopping-view/layout";
import NotFound from "./pages/notfound/index";
import ShoppingHome from "./pages/shopping-view/home";
import ShoppingListing from "./pages/shopping-view/listing";
import ShoppingCheckout from "./pages/shopping-view/checkout";
import ShoppingAccount from "./pages/shopping-view/account";
import CheckAuth from "./components/common/check-auth";
import UnauthPage from "./pages/unauth-page";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./store/authSlice/index";
import { Skeleton } from "@/components/ui/skeleton";
import PaypalReturnPage from "./pages/shopping-view/paypal-return";
import PaymentSuccessPage from "./pages/shopping-view/payment-success";
import SearchProducts from "./pages/shopping-view/search";

function App() {
  const { user, isAuthenticated, isLoading } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (isLoading) return <Skeleton className="w-[800] bg-black h-[600px]" />;

  console.log(isLoading, user);

  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <Routes>
        <Route
          path="/"
          element={
            <CheckAuth
              isAuthenticated={isAuthenticated}
              user={user}
            ></CheckAuth>
          }
        />
        <Route
          path="/auth"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <AuthLayout />
            </CheckAuth>
          }
        >
          <Route path="login" element={<AuthLogin />} />
          <Route path="register" element={<AuthRegister />} />
        </Route>
        <Route
          path="/admin"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <AdminLayout />
            </CheckAuth>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="features" element={<AdminFeatures />} />
        </Route>
        <Route
          path="/shop"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <ShoppingLayout />
            </CheckAuth>
          }
        >
          <Route path="home" element={<ShoppingHome />} />
          <Route path="listing" element={<ShoppingListing />} />
          <Route path="checkout" element={<ShoppingCheckout />} />
          <Route path="account" element={<ShoppingAccount />} />
          <Route path="paypal-return" element={<PaypalReturnPage />} />
          <Route path="payment-success" element={<PaymentSuccessPage />} />
          <Route path="search" element={<SearchProducts />} />
        </Route>
        <Route path="/unauth-page" element={<UnauthPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Login from "./screens/login";
import Signup from "./screens/signup";
import Forgotpassword from "./screens/forgotpassword";
import Home from "./screens/home";
import Product from "./screens/product";
import Cart from "./screens/cart";
import Checkout from "./screens/checkout";
import Account from "./screens/account";   // ✅ new Account screen

import { CartProvider } from "./context/cartContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ✅ Bottom Tabs (like Flipkart)
function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Account" component={Account} /> 
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="login"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="login" component={Login} />
          <Stack.Screen name="signup" component={Signup} />
          <Stack.Screen name="forgotpassword" component={Forgotpassword} />
          {/* ✅ After login → load tabs (Home, Cart, Account) */}
          <Stack.Screen name="main" component={MainTabs} />
          <Stack.Screen name="product" component={Product} />
          <Stack.Screen name="checkout" component={Checkout} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
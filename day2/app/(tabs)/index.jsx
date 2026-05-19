import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import AboutScreen from "../../components/pages/AboutScreen";
import ContactScreen from "../../components/pages/ContactScreen";
import HomeScreen from "../../components/pages/HomeScreen";
import ProfileScreen from "../../components/pages/ProfileScreen";
import SideBar from "../SideBar";

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <SideBar {...props} />}
      screenOptions={{
        headerShown: true,
        drawerType: "front", 
      }}
    >

      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="About Us" component={AboutScreen} />
      <Drawer.Screen name="Contact Us" component={ContactScreen} />
    </Drawer.Navigator>
  );
}

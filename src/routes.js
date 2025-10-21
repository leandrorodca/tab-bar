import React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "./pages/Home";
import Settings from "./pages/Search";
import Profile from "./pages/Profile";
import Notification from "./pages/Notification";
import New from "./pages/New";
import { Entypo, Feather } from "@expo/vector-icons";
import ButtonNew from "./components/ButtonNew";

const Tab = createBottomTabNavigator();

export default function Routes() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#242424", // Cor dos ícones e textos ativos
        tabBarInactiveTintColor: "#646464", // Cor dos ícones e textos inativos
        tabBarStyle: {
          //backgroundColor: '#dcdcdc',
          //  borderTopColor: 'transparent',
        },
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={Home}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Entypo name="home" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Procurar"
        component={Settings}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Feather name="search" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Novo"
        component={New}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ size, color }) => (
            <ButtonNew size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={Profile}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Notificacao"
        component={Notification}
        options={{
          tabBarIcon: ({ size, color }) => (
            <Entypo name="notification" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

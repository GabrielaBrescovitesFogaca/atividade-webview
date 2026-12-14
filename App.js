import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import WebViewScreen from "./src/screens/WebViewScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        {/* JavaScript bloqueado (allowJs={false}) para leitura estática e maior segurança */}
        <Tab.Screen name="IFPR" options={{ title: "IFPR" }}>
          {() => <WebViewScreen uri="https://www.ifpr.edu.br" allowJs={false} />}
        </Tab.Screen>

        {/* JavaScript habilitado (allowJs={true}) pois o portal depende de scripts para carregar manchetes e layouts dinâmicos */}
        <Tab.Screen name="G1" options={{ title: "G1" }}>
          {() => <WebViewScreen uri="https://g1.globo.com" allowJs={true} />}
        </Tab.Screen>

        {/* JavaScript habilitado (allowJs={true}) necessário para a renderização interativa do portal */}
        <Tab.Screen name="UOL" options={{ title: "UOL" }}>
          {() => <WebViewScreen uri="https://www.uol.com.br" allowJs={true} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
import "react-native-gesture-handler";
import { Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import {
  HomeIcon,
  HeartIcon,
  ShoppingBagIcon,
} from "react-native-heroicons/solid";

import "./global.css";

function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-black">
      <Text className="text-xl font-bold text-white">Home</Text>
    </View>
  );
}

function FavoritesScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-black">
      <Text className="text-xl font-bold text-white">Favorites</Text>
    </View>
  );
}

function CheckoutScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-black">
      <Text className="text-xl font-bold text-white">Checkout</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: "#000" },
          tabBarActiveTintColor: "#eab308",
          tabBarInactiveTintColor: "#666",
          tabBarIcon: ({ color, size }) => {
            if (route.name === "Home") {
              return <HomeIcon color={color} size={size} />;
            }
            if (route.name === "Favorites") {
              return <HeartIcon color={color} size={size} />;
            }
            if (route.name === "Checkout") {
              return <ShoppingBagIcon color={color} size={size} />;
            }
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} />
        <Tab.Screen name="Checkout" component={CheckoutScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

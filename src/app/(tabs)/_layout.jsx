import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import Fontisto from '@expo/vector-icons/Fontisto';
import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => <AntDesign name="home" size={size} color={color} />,
          title: "Home"
        }}
      />
      <Tabs.Screen
        name="explorer"
        options={{
          tabBarIcon: ({ color, size }) => <Entypo name="controller-play" size={size} color={color} />,
          title: "Explorer"
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ color, size }) => <Fontisto name="player-settings" size={size} color={color} />,
          title: "Settings"
        }}
      />

    </Tabs>
  )
}
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
        }}
      />

      <Tabs.Screen
        name="absensi"
        options={{
          title: "Absensi",
        }}
      />

      <Tabs.Screen
        name="proker"
        options={{
          title: "Proker",
        }}
      />

      <Tabs.Screen
        name="laporan"
        options={{
          title: "Laporan",
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
        }}
      />
    </Tabs>
  );
}
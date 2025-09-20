import React from "react";
import { Stack } from "expo-router";

export default function RootStack() {
  return (
    <Stack>
      <Stack.Screen name="index"  />
      <Stack.Screen name="tabs"  />
    </Stack>
  );
}

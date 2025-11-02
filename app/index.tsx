import { Button } from "@react-navigation/elements";
import { Link } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);

  function showAlert() {
    alert("ボタンが押されました");
  }

  return (
    <View style={{
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 10
    }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Welcome to the App!</Text>
      <Text>カウント: {count}</Text>
      <Button onPressIn={() => setCount(count + 1)}>カウントアップ</Button>
      <Button onPressIn={showAlert}>アラート表示</Button>
      <Link href="/page">ページ切り替え</Link>
    </View>
  )
}

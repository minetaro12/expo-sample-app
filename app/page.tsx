import { Text, View } from "react-native";

export default function Page() {
  return (
    <View style={{
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 10
    }}
    >
      <Text>これは別のページです。</Text>
    </View>
  )
}

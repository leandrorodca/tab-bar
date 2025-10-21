import { StyleSheet, View } from "react-native";
import { Entypo } from "@expo/vector-icons";

export default function ButtonNew({ size, color }) {
  return (
    <View style={styles.container}>
      <Entypo name="plus" size={size} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 60,
    height: 60,
    backgroundColor: "#3eccf5",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
});

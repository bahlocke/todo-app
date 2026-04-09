import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";
import TodoList from "./TodoList";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TodoList />
      <Link href="/about" style={styles.button}>
        Go to About screen
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
  },  
  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
  },
});

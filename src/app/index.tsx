
// import { View, Text, StyleSheet } from "react-native";

// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>
//         Hello React Native!
//       </Text>

//       <Text style={styles.subtitle}>
//         Welcome to my first mobile application.
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f0f4f8",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },

//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: "#2563eb",
//   },

//   subtitle: {
//     fontSize: 16,
//     color: "#475569",
//     marginTop: 12,
//     textAlign: "center",
//   },
// });



import { View, Image, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://picsum.photos/300"
        }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
});

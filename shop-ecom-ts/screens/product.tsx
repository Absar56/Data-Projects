import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { imageMap } from "../utils/imagemap";

export default function Product() {
  const route = useRoute<any>();
  const nav = useNavigation<any>();
  const product = route.params?.product;

  return (
    <View style={styles.container}>
      <Image
        source={imageMap[product.image]}
        style={styles.img}
      />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>₹ {product.price.toFixed(2)}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => nav.navigate("cart", { add: product })}
      >
        <Text style={styles.btnText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#f7f8fb",
  },
  img: {
    width: "100%",
    height: 260,
    resizeMode: "contain",
    marginTop: 20, // 
  },
  name: { fontSize: 20, fontWeight: "800", marginTop: 16 },
  price: { color: "#0a7", fontWeight: "800", marginTop: 8 },
  desc: { marginTop: 10, color: "#555", lineHeight: 20 },
  btn: {
    backgroundColor: "#ff6a00",
    padding: 14,
    borderRadius: 10,
    marginTop: 24,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
});
import React from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/components/Context"

const fetchElectronics = async () => {
  const res = await fetch(
    "https://fakestoreapi.com/products/category/electronics"
  );
  return res.json();
};

export default function Electronics() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["electronics"],
    queryFn: fetchElectronics,
  });

  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCart();

  if (isLoading) return <Text>Loading...</Text>;
  if (error) return <Text>Error loading products</Text>;

  const getCartItem = (id: string) => cart.find((i) => i.id === id);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const cartItem = getCartItem(item.id.toString());
          return (
            <View style={styles.card}>
              <Image
                source={{ uri: item.image }}
                style={styles.image}
                resizeMode="contain"
              />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>

              {cartItem ? (
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    onPress={() => decreaseQuantity(item.id.toString())}
                    style={styles.quantityButton}
                  >
                    <Text style={styles.quantityText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantityValue}>{cartItem.quantity}</Text>
                  <TouchableOpacity
                    onPress={() => increaseQuantity(item.id.toString())}
                    style={styles.quantityButton}
                  >
                    <Text style={styles.quantityText}>+</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.button}
                  onPress={() =>
                    addToCart({
                      id: item.id.toString(),
                      name: item.title,
                      price: item.price,
                      quantity: 1,
                    })
                  }
                >
                  <Text style={styles.buttonText}>Add to Cart</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
  image: { width: 100, height: 100, marginBottom: 8 },
  title: { fontSize: 16, fontWeight: "600" },
  description: { fontSize: 14, marginTop: 4 },
  button: {
    marginTop: 10,
    backgroundColor: "#FF6F61",
    paddingVertical: 8,
    borderRadius: 25,
    alignItems: "center",
    width: 100,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  quantityButton: {
    backgroundColor: "#FF6F61",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 25,
  },
  quantityText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  quantityValue: { marginHorizontal: 12, fontSize: 16, fontWeight: "bold" },
});

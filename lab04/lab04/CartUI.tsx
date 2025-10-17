import React, { FC, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
} from "react-native";

interface Product {
  id: string;
  title: string;
  supplier: string;
  originalPrice: number;
  discountPrice: number;
  image: string;
}

const CartUI: FC = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      title: "Nguyên hàm, tích phân và ứng dụng",
      supplier: "Cung cấp bởi Tiki Trading",
      originalPrice: 200000,
      discountPrice: 141800,
      image:
        "https://salt.tikicdn.com/cache/w1200/ts/product/7a/5e/62/8a692ce25c7ed5778c5e2e72576a15cc.jpg",
    },
   
  ]);

  // Lưu số lượng cho từng sản phẩm
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    "1": 1,
    "2": 1,
    "3": 1,
  });

  const incrementCount = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const decrementCount = (id: string) => {
    setCounts((prev) => {
      const newCount = (prev[id] || 1) - 1;
      return { ...prev, [id]: newCount > 0 ? newCount : 1 };
    });
  };

  const renderItem = ({ item }: { item: Product }) => {
    const count = counts[item.id] || 1;
    const total = item.discountPrice * count;

    return (
      <View style={styles.productRow}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <View style={{ flex: 1 }}>
          <Text style={styles.productTitle}>{item.title}</Text>
          <Text style={styles.supplier}>{item.supplier}</Text>
          <Text style={styles.originalPrice}>
            {item.originalPrice.toLocaleString("vi-VN")} đ
          </Text>
          <Text style={styles.discountPrice}>
            {item.discountPrice.toLocaleString("vi-VN")} đ
          </Text>

          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => decrementCount(item.id)}
            >
              <Text>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{count}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => incrementCount(item.id)}
            >
              <Text>+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ marginLeft: 10 }}>
              <Text style={{ color: "blue" }}>Mua sau</Text>
            </TouchableOpacity>
          </View>

          <Text style={{ marginTop: 5, fontWeight: "bold" }}>
            Thành tiền: {total.toLocaleString("vi-VN")} đ
          </Text>
        </View>
      </View>
    );
  };

  const totalAll = products.reduce(
    (sum, p) => sum + p.discountPrice * (counts[p.id] || 1),
    0
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListFooterComponent={
          <>
            {/* Mã giảm giá */}
            <View style={styles.couponRow}>
              <TouchableOpacity style={styles.couponBtn}>
                <Text style={{ color: "#000" }}>Mã giảm giá</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.applyBtn}>
                <Text style={{ color: "white" }}>Áp dụng</Text>
              </TouchableOpacity>
            </View>

            {/* Phiếu quà tặng */}
            <Text style={styles.giftText}>
              Bạn có phiếu quà tặng Tiki/Got it/Urbox?{" "}
              <TouchableOpacity>
                <Text style={{ color: "blue" }}>Nhập tại đây</Text>
              </TouchableOpacity>
            </Text>

            {/* Tạm tính */}
            <View style={styles.subtotalBox}>
              <Text style={{ color: "#000" }}>Tạm tính</Text>
              <Text style={styles.totalPrice}>
                {totalAll.toLocaleString("vi-VN")} đ
              </Text>
            </View>

            {/* Thành tiền */}
            <View style={styles.finalRow}>
              <Text style={{ fontWeight: "bold" }}>Thành tiền</Text>
              <Text
                style={[styles.totalPrice, { fontWeight: "bold", fontSize: 18 }]}
              >
                {totalAll.toLocaleString("vi-VN")} đ
              </Text>
            </View>

            {/* Nút đặt hàng */}
            <TouchableOpacity style={styles.checkoutBtn}>
              <Text style={{ color: "white", fontWeight: "bold" }}>
                TIẾN HÀNH ĐẶT HÀNG
              </Text>
            </TouchableOpacity>
          </>
        }
      />
    </View>
  );
};

export default CartUI;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
  productRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  productImage: {
    width: 80,
    height: 80,
    marginRight: 10,
    resizeMode: "contain",
  },
  productTitle: { fontSize: 14, fontWeight: "bold" },
  supplier: { fontSize: 12, color: "#555" },

  originalPrice: {
    fontSize: 12,
    color: "#888",
    textDecorationLine: "line-through",
  },
  discountPrice: {
    color: "red",
    fontWeight: "bold",
    marginVertical: 2,
  },

  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  qtyBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 3,
  },
  qtyText: { marginHorizontal: 10 },
  couponRow: {
    flexDirection: "row",
    marginVertical: 10,
  },
  couponBtn: {
    flex: 1,
    backgroundColor: "#FFD700",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginRight: 5,
  },
  applyBtn: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  giftText: { fontSize: 12, marginVertical: 5 },
  subtotalBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 5,
    backgroundColor: "#f2f2f2",
    marginTop: 10,
  },
  finalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 5,
    backgroundColor: "#fff",
  },
  totalPrice: { color: "red", fontSize: 16 },
  checkoutBtn: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
});

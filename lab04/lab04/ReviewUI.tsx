import { MaterialIcons } from "@expo/vector-icons";
import React, { FC } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ReviewUI: FC = () => (
  <View style={[styles.container, { backgroundColor: "#fff" }]}>
    {/* Hàng chứa hình và tên sản phẩm */}
    <View
      style={{ flexDirection: "row", marginBottom: 15, alignItems: "center" }}
    >
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1587145820098-23e484e69816?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dXNifGVufDB8fDB8fHww",
        }}
        style={{ width: 80, height: 80, marginRight: 10, borderRadius: 8 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>
          USB Bluetooth Music Receiver HJX-001
        </Text>
      </View>
    </View>

    {/* Đánh giá */}
    <Text
      style={{
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 5,
        textAlign: "center",
      }}
    >
      Cực kỳ hài lòng
    </Text>
    <Text style={{ fontSize: 24, marginBottom: 10, textAlign: "center" }}>
      ⭐ ⭐ ⭐ ⭐ ⭐
    </Text>

    {/* Button thêm hình ảnh */}
    <TouchableOpacity style={styles.outlineButton}>
      <MaterialIcons
        name="camera-alt"
        size={30}
        color="black"
        style={{ marginRight: 6 }}
      />
      <Text style={{ fontWeight: "bold" }}>Thêm hình ảnh</Text>
    </TouchableOpacity>

    {/* Textarea */}
    <TextInput
      placeholder="Hãy chia sẻ điều bạn thích về sản phẩm"
      style={styles.textarea}
      multiline
    />

    {/* Nút gửi */}
    <TouchableOpacity style={[styles.button, { backgroundColor: "blue" }]}>
      <Text style={{ color: "white", fontWeight: "bold" }}>Gửi</Text>
    </TouchableOpacity>
  </View>
);

export default ReviewUI;

const styles = StyleSheet.create({
  container: {
    width: 360,
    height: 640,
    padding: 20,
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "100%",
    height: 100,
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    textAlignVertical: "top",},
  button: {
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginVertical: 10,
    width: "100%",
  },
  outlineButton: {
    flexDirection: "row", 
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "blue",
    marginVertical: 10,
    width: "100%",
  },
});

import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { FC, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const LoginUI: FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <LinearGradient colors={["#FBCB00", "#BF9A00"]} style={styles.container}>
      <Text style={styles.title}>LOGIN</Text>

      {/* Name Input */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="person" size={24} color="black" />
        <TextInput placeholder="Name" style={styles.input} />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <MaterialIcons name="lock" size={24} color="black" />
        <TextInput
          placeholder="Password"
          secureTextEntry={!showPassword}
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <MaterialIcons
            name={showPassword ? "visibility" : "visibility-off"}
            size={24}
            color="black"
          />
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.forgotText}>Forgot your password?</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default LoginUI;

const styles = StyleSheet.create({
  container: {
    width: 360,
    height: 640,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5, // Android shadow
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 60,
    alignSelf: "flex-start",
    color: "black",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginVertical: 10,
    width: "100%",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: 10,
  },
  button: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 5,
    alignItems: "center",
    marginVertical: 15,
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  forgotText: {
    marginTop: 10,
    color: "black",
  },
});

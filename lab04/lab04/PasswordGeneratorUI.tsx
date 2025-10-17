import Checkbox from "expo-checkbox";
import React, { FC, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const PasswordGeneratorUI: FC = () => {
  const [lowercase, setLowercase] = useState<boolean>(true);
  const [uppercase, setUppercase] = useState<boolean>(false);
  const [number, setNumber] = useState<boolean>(true);
  const [symbol, setSymbol] = useState<boolean>(false);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {/* PASSWORD GENERATOR */}
        <Text style={styles.title}>PASSWORD</Text>
        <Text style={[styles.title, { marginTop: -10 }]}>GENERATOR</Text>

        {/* Ô hiển thị password */}
        <View style={styles.passwordBox}>
          <TextInput
            style={{ color: "white", fontWeight: "bold" }}
            placeholder=""
            placeholderTextColor="#aaa"
          />
        </View>

        {/* Password length */}
        <View style={styles.row}>
          <Text style={styles.label}>Password length</Text>
          <TextInput
            keyboardType="numeric"
            style={styles.lengthInput}
            placeholder=""
            placeholderTextColor="#555"
          />
        </View>

        {/* Checkbox options */}
        <View style={styles.row}>
          <Text style={styles.label}>Include lower case letters</Text>
          <Checkbox
            value={lowercase}
            onValueChange={setLowercase}
            color={lowercase ? "black" : undefined}
            style={styles.checkboxStyle}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Include upcase letters</Text>
          <Checkbox
            value={uppercase}
            onValueChange={setUppercase}
            color={uppercase ? "black" : undefined}
            style={styles.checkboxStyle}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Include number</Text>
          <Checkbox
            value={number}
            onValueChange={setNumber}
            color={number ? "black" : undefined}
            style={styles.checkboxStyle}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Include special symbol</Text>
          <Checkbox
            value={symbol}
            onValueChange={setSymbol}
            color={symbol ? "black" : undefined}
            style={styles.checkboxStyle}
          />
        </View>

        {/* Generate Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={{ color: "white", fontWeight: "bold" }}>
            GENERATE PASSWORD
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PasswordGeneratorUI;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ddd",
  },
  container: {
    width: 320,
    height: 600,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "#1e2a78",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
  passwordBox: {
    backgroundColor: "#11153a",
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    paddingHorizontal: 10,
    marginVertical: 20,
    width: "100%",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 14,
    width: "100%",
  },
  label: {
    color: "white",
    fontWeight: "bold",
    flex: 1,
  },
  lengthInput: {
    backgroundColor: "white",
    width: 130,
    height: 40,
    borderRadius: 4,
    paddingHorizontal: 5,
    textAlign: "center",
    fontWeight: "bold",
  },
  checkboxStyle: {
    backgroundColor: "white",
    borderRadius: 4,
    width: 24,
    height: 24,
  },
  button: {
    backgroundColor: "#3B3B98",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 30,
    width: "100%",
  },
});

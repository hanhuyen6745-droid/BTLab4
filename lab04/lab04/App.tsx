import React, { FC } from "react";
import { ScrollView, View } from "react-native";
import LoginUI from "./LoginUI";
import ReviewUI from "./ReviewUI";
import CartUI from "./CartUI";
import PasswordGeneratorUI from "./PasswordGeneratorUI";

const App: FC = () => {
  return (
    <ScrollView horizontal pagingEnabled style={{ flex: 1 }}>
      <View style={{ width: 360, height: 640 }}>
        <LoginUI />
      </View>
      <View style={{ width: 360, height: 640 }}>
        <ReviewUI />
      </View>
      <View style={{ width: 360, height: 640 }}>
        <CartUI />
      </View>
      <View style={{ width: 360, height: 640 }}>
        <PasswordGeneratorUI />
      </View>
    </ScrollView>
  );
};

export default App;

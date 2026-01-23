import React, { useState } from "react";
import { StyleSheet, View, Text, TouchableOpacity, Image, Button, ActivityIndicator, Modal, Switch, TextInput, Pressable } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { useOAuth } from "@clerk/clerk-expo";
import { AntDesign } from "@expo/vector-icons";
import { isEnabled } from "react-native/Libraries/Performance/Systrace";

const LoginScreen = ({ navigation }) => {
  const { startOAuthFlow: startGoogleAuthFlow } = useOAuth({
    strategy: "oauth_google",
  });
  const { startOAuthFlow: startAppleAuthFlow } = useOAuth({
    strategy: "oauth_apple",
  });

  const [isVisible, setIsVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const onPress = async (authType: string) => {
    try {
      if (authType === "google") {
        const { createdSessionId, setActive } = await startGoogleAuthFlow();
        if (createdSessionId) {
          setActive({ session: createdSessionId });
          navigation.navigate("NotesDashboardScreen");
        }
      } else if (authType === "apple") {
        const { createdSessionId, setActive } = await startAppleAuthFlow();
        if (createdSessionId) {
          setActive({ session: createdSessionId });
          navigation.navigate("NotesDashboardScreen");
        }
      }
    } catch (err) {
      console.error("OAuth error", err);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Pressable
          className="bg-blue-500 px-6 py-3 rounded-lg active:opacity-80"
          onPress={() => console.log('Pressed')}
        >
          <Text className="text-white text-center font-semibold">Press me</Text>
        </Pressable>
        <View className="p-4">
          <TextInput
            placeholder="Enter text..."
            className="border border-gray-300 rounded-lg p-3 text-base"
            cursorColorClassName="accent-blue-500"
            selectionColorClassName="accent-blue-200"
            placeholderTextColorClassName="accent-gray-400 dark:accent-gray-500"
            underlineColorAndroidClassName="accent-transparent"
          />
        </View>
        <TouchableOpacity
          onPress={() => console.log('Pressed')}
          activeOpacity={0.7}
          className="bg-blue-500 rounded-lg p-4 m-2"
        >
          <Text className="text-white font-bold text-center">
            Press Me
          </Text>
        </TouchableOpacity>
        <Text
          className="text-lg font-bold text-gray-900 dark:text-white"
          selectionColorClassName="accent-blue-500"
        >
          Hello World
        </Text>
        <View className="p-4">
          <Switch
            value={isEnabled}
            onValueChange={setIsEnabled}
            className="m-2 mb-8"
            thumbColorClassName="accent-white"
            trackColorOnClassName="accent-blue-500 dark:accent-blue-400"
            trackColorOffClassName="accent-gray-300 dark:accent-gray-700"
            ios_backgroundColorClassName="accent-gray-300"
          />
        </View>
        <Button
          title="Press me"
          colorClassName="accent-blue-500 dark:accent-blue-400"
          onPress={() => setIsVisible(true)}
        />
        <Modal
          visible={isVisible}
          transparent
          animationType="slide"
          backdropColorClassName="accent-black/50"
        >
          <View className="flex-1 justify-center items-center">
            <View className="bg-white rounded-lg p-6 w-4/5">
              <Text className="text-xl font-bold mb-4">Modal Title</Text>
              <Button title="Close" onPress={() => setIsVisible(false)} />
            </View>
          </View>
        </Modal>
        <Image
          source={require("../assets/icons/logo.png")} // Ensure the correct path to your logo image file
          style={styles.logo}
        />
        <Text style={styles.title} className="text-red-600">Log in to your account</Text>
        <Text style={styles.subtitle}>Welcome! Please login below.</Text>
        <ActivityIndicator
          className="m-4 mb-8"
          size="large"
          colorClassName="accent-green-500 dark:accent-green-400"
        />
        <TouchableOpacity
          style={styles.buttonGoogle}
          onPress={() => onPress("google")}
        >
          <Image
            style={styles.googleIcon}
            source={require("../assets/icons/google.png")}
          />
          <Text style={{ ...styles.buttonText, color: "#344054" }}>
            Continue with Google
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonApple}
          onPress={() => onPress("apple")}
        >
          <AntDesign name="apple" size={24} color="black" />
          <Text
            style={{ ...styles.buttonText, color: "#344054", marginLeft: 12 }}
          >
            Continue with Apple
          </Text>
        </TouchableOpacity>

        <View style={styles.signupContainer}>
          <Text style={{ fontFamily: "Regular" }}>Don’t have an account? </Text>
          <Text>Sign up above.</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
    width: "98%",
  },
  logo: {
    width: 74,
    height: 74,
    marginTop: 20,
  },
  title: {
    marginTop: 49,
    fontSize: RFValue(21),
    fontFamily: "SemiBold",
  },
  subtitle: {
    marginTop: 8,
    fontSize: RFValue(14),
    color: "#000",
    fontFamily: "Regular",
    marginBottom: 32,
    textAlign: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#D0D5DD",
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    fontFamily: "Regular",
    fontSize: RFValue(14),
  },
  buttonEmail: {
    backgroundColor: "#0D87E1",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    marginBottom: 24,
    minHeight: 44,
  },
  buttonText: {
    textAlign: "center",
    color: "#FFF",
    fontFamily: "SemiBold",
    fontSize: RFValue(14),
  },
  buttonTextWithIcon: {
    marginLeft: 10,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#000",
  },
  dividerText: {
    marginHorizontal: 10,
    color: "#000",
    fontFamily: "Medium",
  },
  buttonGoogle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    width: "100%",
    marginBottom: 12,
    height: 44,
  },
  buttonApple: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    width: "100%",
    marginBottom: 32,
  },
  signupContainer: {
    flexDirection: "row",
  },
  signupText: {
    color: "#4D9DE0",
    fontFamily: "SemiBold",
  },
  googleIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  errorText: {
    fontSize: RFValue(14),
    color: "tomato",
    fontFamily: "Medium",
    alignSelf: "flex-start",
    marginBottom: 8,
    marginLeft: 4,
  },
});

export default LoginScreen;

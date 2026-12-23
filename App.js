import React from "react";
import { StatusBar, useColorScheme } from "react-native";
import { WebView } from "react-native-webview";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const html = require("./html");
const hideInstall = "(function(){var b=document.getElementById('ibtn');if(b)b.style.display='none';})();true;";

export default function App() {
  const dark = useColorScheme() === "dark";
  const bg = dark ? "#000000" : "#f2f2f7";
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
        <StatusBar barStyle={dark ? "light-content" : "dark-content"} backgroundColor={bg} />
        <WebView
          originWhitelist={["*"]}
          source={{ html, baseUrl: "https://app.pedidos.invalid/" }}
          javaScriptEnabled
          domStorageEnabled
          injectedJavaScript={hideInstall}
          style={{ flex: 1, backgroundColor: bg }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

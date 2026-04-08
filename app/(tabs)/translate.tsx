import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export default function TranslateScreen() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    try {
      const response = await fetch(`${API_BASE_URL}/translate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: inputText,
          targetLang: "ZH",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log("后端报错:", data);
        setTranslatedText("翻译失败");
        return;
      }

      setTranslatedText(data.result || "没有返回结果");
    } catch (error) {
      console.log("请求失败:", error);
      setTranslatedText("网络错误");
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Translate</Text>

      <TextInput
        placeholder="输入文本"
        value={inputText}
        onChangeText={setInputText}
        style={{
          borderWidth: 1,
          padding: 10,
          marginTop: 10,
          marginBottom: 10,
        }}
      />

      <Button title="Translate" onPress={handleTranslate} />

      <Text style={{ marginTop: 20 }}>{translatedText}</Text>
    </View>
  );
}
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useSavedItems } from '../../contexts/SavedItemsContext';

export default function HomeScreen() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const { addSavedItem, removeSavedItem, isItemSaved, savedItems } = useSavedItems();

  const handleTranslate = () => {
    if (!input.trim()) return;

    const translated = `English translation of: ${input}`;
    setResult(translated);
    Keyboard.dismiss();
  };

  const handleSaveToggle = () => {
    if (!result) return;

    if (isItemSaved(result)) {
      removeSavedItem(result);
    } else {
      addSavedItem(result);
    }

    Keyboard.dismiss();
  };

  const saved = result ? isItemSaved(result) : false;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View
        style={{
          flex: 1,
          backgroundColor: '#fff',
          paddingHorizontal: 24,
          paddingTop: 80,
        }}
      >
        <Text style={{ fontSize: 30, fontWeight: '600', marginBottom: 20 }}>
          Translate
        </Text>

        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Type Chinese or English here..."
          placeholderTextColor="#999"
          multiline={false}
          returnKeyType="done"
          onSubmitEditing={handleTranslate}
          blurOnSubmit={true}
          style={{
            height: 88,
            borderWidth: 1,
            borderColor: '#d9d9d9',
            borderRadius: 16,
            paddingHorizontal: 16,
            fontSize: 22,
            fontWeight: '500',
            marginBottom: 20,
          }}
        />

        <TouchableOpacity
          onPress={handleTranslate}
          style={{
            backgroundColor: '#111',
            paddingVertical: 16,
            borderRadius: 14,
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
            Translate
          </Text>
        </TouchableOpacity>

        <View
          style={{
            borderWidth: 1,
            borderColor: '#e5e5e5',
            borderRadius: 16,
            padding: 16,
            marginBottom: 24,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: '600' }}>
              English Translation
            </Text>

            <TouchableOpacity onPress={handleSaveToggle}>
              <Text
                style={{
                  fontSize: 24,
                  color: saved ? '#D4AF37' : '#999',
                }}
              >
                ★
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={{ fontSize: 16, color: '#333' }}>
            {result || 'Your translation will appear here.'}
          </Text>
        </View>

        <Text style={{ fontSize: 14, color: '#999' }}>
          Saved count: {savedItems.length}
        </Text>
      </View>
    </TouchableWithoutFeedback>
  );
}
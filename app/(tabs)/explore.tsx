import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSavedItems } from '../../contexts/SavedItemsContext';

export default function AIScreen() {
  const [generatedText, setGeneratedText] = useState('');
  const { savedItems } = useSavedItems();

  const handleGenerate = () => {
    if (savedItems.length === 0) {
      setGeneratedText('Please save some words or sentences first.');
      return;
    }

    setGeneratedText(`AI content based on: ${savedItems.join(', ')}`);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 24,
        paddingTop: 80,
      }}
    >
      <Text style={{ fontSize: 30, fontWeight: '600', marginBottom: 12 }}>
        AI
      </Text>

      <Text style={{ fontSize: 16, color: '#666', marginBottom: 16 }}>
        Your saved words and sentences will appear here.
      </Text>

      <Text style={{ fontSize: 14, color: '#999', marginBottom: 12 }}>
        Saved count: {savedItems.length}
      </Text>

      <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 12 }}>
        Saved Items
      </Text>

      <View
        style={{
          borderWidth: 1,
          borderColor: '#e5e5e5',
          borderRadius: 16,
          padding: 16,
          marginBottom: 24,
        }}
      >
        {savedItems.length === 0 ? (
          <Text style={{ fontSize: 15, color: '#666' }}>
            No saved items yet.
          </Text>
        ) : (
          savedItems.map((item, index) => (
            <View
              key={`${item}-${index}`}
              style={{
                borderBottomWidth: index === savedItems.length - 1 ? 0 : 1,
                borderBottomColor: '#eee',
                paddingVertical: 8,
              }}
            >
              <Text style={{ fontSize: 15, color: '#333' }}>{item}</Text>
            </View>
          ))
        )}
      </View>

      <TouchableOpacity
        onPress={handleGenerate}
        style={{
          backgroundColor: '#111',
          paddingVertical: 16,
          borderRadius: 14,
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
          Generate with AI
        </Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 12 }}>
        Generated Result
      </Text>

      <View
        style={{
          borderWidth: 1,
          borderColor: '#e5e5e5',
          borderRadius: 16,
          padding: 16,
        }}
      >
        <Text style={{ fontSize: 15, color: '#333' }}>
          {generatedText || 'Your AI result will appear here.'}
        </Text>
      </View>
    </View>
  );
}
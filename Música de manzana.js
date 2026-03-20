import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useTodoStore = create(
  persist(
    (set) => ({
      todos: [],
      addTodo: (textoTarea) => set((state) => ({
        todos: [...state.todos, { id: Date.now().toString(), text: textoTarea }]
      })),
      removeTodo: (id) => set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id)
      })),
    }),
    {
      name: 'mi-todo-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default function App() {
  const [inputText, setInputText] = useState('');
  const { todos, addTodo, removeTodo } = useTodoStore();

  const handleAdd = () => {
    if (inputText.trim() === '') return;
    addTodo(inputText);
    setInputText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎸 Mi Setlist Inmortal</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe el nombre de tu próximo hit..."
          placeholderTextColor="#999"
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>¡GRABAR!</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>✨ {item.text}</Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeTodo(item.id)}
            >
              <Text style={styles.deleteButtonText}>BORRAR</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#1a1a1a',
    marginTop: 30,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff00ff',
    marginBottom: 25,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    color: '#fff',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#ff00ff',
    padding: 15,
    marginLeft: 10,
    borderRadius: 10,
    justifyContent: 'center',
    elevation: 5,
  },
  addButtonText: {
    color: 'black',
    fontWeight: '900',
  },
  todoItem: {
    flexDirection: 'row',
    backgroundColor: '#2a2a2a',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderLeftWidth: 5,
    borderLeftColor: '#00ffff',
  },
  todoText: {
    fontSize: 18,
    color: '#eee',
    flex: 1,
  },
  deleteButton: {
    backgroundColor: '#ff4d4d',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

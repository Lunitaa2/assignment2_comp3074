import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>About Developer</Text>
        <Text style={styles.label}>Full Name</Text>
        <Text style={styles.value}>Luna Valentina Ortega Aguilera</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>101477171</Text>

        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>COMP3074 - Assignment 2</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Main Screen</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#F5F7FA',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: '#DCE3EC',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A4B84',
    marginBottom: 18,
    textAlign: 'center',
  },
  label: {
    fontSize: 13,
    color: '#666',
    textTransform: 'uppercase',
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
    marginTop: 2,
  },
  button: {
    backgroundColor: '#1A4B84',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

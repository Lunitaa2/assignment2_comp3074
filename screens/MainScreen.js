import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
  Keyboard,
} from 'react-native';
export default function MainScreen({ navigation }) {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    Keyboard.dismiss();

    const numHours = parseFloat(hours);
    const numRate = parseFloat(rate);
    const numTaxRate = parseFloat(taxRate);

    if (
      isNaN(numHours) ||
      isNaN(numRate) ||
      isNaN(numTaxRate) ||
      numHours < 0 ||
      numRate < 0 ||
      numTaxRate < 0
    ) {
      Alert.alert(
        'Invalid Input',
        'Please enter valid non-negative numbers for hours worked, hourly rate, and tax rate (e.g., 0.13).'
      );
      return;
    }

    let regularPay = 0;
    let overtimePay = 0;

    if (numHours <= 40) {
      regularPay = numHours * numRate;
      overtimePay = 0;
    } else {
      regularPay = 40 * numRate;
      overtimePay = (numHours - 40) * numRate * 1.5;
    }

    const totalPay = regularPay + overtimePay;
    const tax = regularPay * numTaxRate;

    setResults({
      regularPay: regularPay.toFixed(2),
      overtimePay: overtimePay.toFixed(2),
      totalPay: totalPay.toFixed(2),
      tax: tax.toFixed(2),
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Pay Calculator</Text>

      <Text style={styles.label}>Number of Hours Worked</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 45"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
      />

      <Text style={styles.label}>Hourly Rate ($)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 20"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      <Text style={styles.label}>Tax Rate (decimal, e.g., 0.13)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 0.13"
        keyboardType="numeric"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <Pressable style={styles.button} onPress={handleCalculate}>
        <Text style={styles.buttonText}>Calculate Pay</Text>
      </Pressable>

      {results && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Calculation Summary</Text>
          <View style={styles.row}>
            <Text style={styles.resultLabel}>Regular Pay:</Text>
            <Text style={styles.resultValue}>${results.regularPay}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.resultLabel}>Overtime Pay:</Text>
            <Text style={styles.resultValue}>${results.overtimePay}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.resultLabel}>Total Pay:</Text>
            <Text style={styles.resultValueBold}>${results.totalPay}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.resultLabel}>Tax:</Text>
            <Text style={styles.resultValue}>${results.tax}</Text>
          </View>
        </View>
      )}

      <Pressable
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('About')}
      >
        <Text style={styles.secondaryButtonText}>Go to About Screen</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F5F7FA',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A4B84',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#1A4B84',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 16,
    marginTop: 22,
    borderWidth: 1,
    borderColor: '#DCE3EC',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A4B84',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  resultLabel: {
    fontSize: 16,
    color: '#444',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  resultValueBold: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A4B84',
  },
  secondaryButton: {
    marginTop: 24,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1A4B84',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#1A4B84',
    fontSize: 15,
    fontWeight: '600',
  },
});

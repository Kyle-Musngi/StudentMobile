import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const ConfirmationScreen = ({ route, navigation }) => {
  const { studentData } = route.params;

  return (
<View style={styles.container}>
      <Text style={styles.header}>Student Record Confirmed!</Text>

      {/* Replicating input-like display for each piece of data */}
      <View style={styles.displayField}>
        <Text style={styles.value}>{studentData.studentId}</Text>
      </View>

      <View style={styles.displayField}>
        <Text style={styles.value}>{studentData.fullName}</Text>
      </View>

      <View style={styles.displayField}>
        <Text style={styles.value}>{studentData.course}</Text>
      </View>

      <View style={styles.displayField}>
        <Text style={styles.value}>{studentData.yearLevel}</Text>
      </View>
      
      {/* Button to go back */}
      <View style={styles.buttonContainer}>
        <Button
          title="Go Back to Form"
          onPress={() => navigation.goBack()}
          color="#3498db" // Using a consistent button color
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 200,
    backgroundColor: '#ffdbd4', // Light pink background color
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  displayField: {
    height: 50,
    width: '100%', // Match width of input fields
    backgroundColor: '#e6f0ff', // Light blue background for data display
    justifyContent: 'center',
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderColor: '#cce0ff', // Subtle border
    borderWidth: 1,
  },
  value: {
    fontSize: 16,
    color: '#333', // Darker text for readability
  },
  buttonContainer: {
    width: '100%',
    marginTop: 20,
    borderRadius: 8,
    overflow: 'hidden', // Ensures button color fills rounded corners
  },
});

export default ConfirmationScreen;
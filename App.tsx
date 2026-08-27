import React, { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Alert,
  Platform,
  Animated,
} from 'react-native';

export default function App() {
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [contactNumber, setContactNumber] = useState<string>('');
  const [Password, setPassword] = useState<string>('');
  const [ConfirmPassword, setConfirmPassword] = useState<string>('');
  const [Gender, setGender] = useState<string>('');

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const clearForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setContactNumber('');
    setPassword('');
    setConfirmPassword('');
    setGender('');
  };

  const handleRegister = () => {
    if (Platform.OS === 'web') {
      if (
        !firstName ||
        !lastName ||
        !email ||
        !contactNumber ||
        !Password ||
        !ConfirmPassword ||
        !Gender
      ) {
        window.alert('Missing Information, Please fill in all fields.');
        return;
      }
      if (Password !== ConfirmPassword) {
        window.alert('Password Mismatch, Passwords do not match.');
        return;
      }

      console.log('Registering user:', {
        firstName,
        lastName,
        email,
        contactNumber,
        Gender,
      });
      window.alert(
        'Registration Successful, You have been registered successfully!'
      );
    } else {
      if (
        !firstName ||
        !lastName ||
        !email ||
        !contactNumber ||
        !Password ||
        !ConfirmPassword ||
        !Gender
      ) {
        Alert.alert('Missing Information', 'Please fill in all fields.');
        return;
      }
      if (Password !== ConfirmPassword) {
        Alert.alert('Password Mismatch', 'Passwords do not match.');
        return;
      }

      console.log('Registering user:', {
        firstName,
        lastName,
        email,
        contactNumber,
        Gender,
      });
      Alert.alert(
        'Registration Successful',
        'You have been registered successfully!'
      );
    }
  };

  const genderOptions = ['Male', 'Female', 'Other'];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('./assets/favicon.png')} style={styles.logo} />

      <Text style={styles.title}>Registration Form</Text>

      <Text>First Name</Text>
      <TextInput
        placeholder="Enter your first name"
        style={styles.input}
        value={firstName}
        onChangeText={setFirstName}
      />

      <Text>Last Name</Text>
      <TextInput
        placeholder="Enter your last name"
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
      />

      <Text>Email</Text>
      <TextInput
        placeholder="Enter email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <Text>Contact Number</Text>
      <TextInput
        placeholder="Enter contact number"
        style={styles.input}
        value={contactNumber}
        onChangeText={setContactNumber}
      />

      <Text>Password</Text>
      <TextInput
        placeholder="Enter password"
        secureTextEntry
        style={styles.input}
        value={Password}
        onChangeText={setPassword}
      />

      <Text>Confirm Password</Text>
      <TextInput
        placeholder="Confirm password"
        secureTextEntry
        style={styles.input}
        value={ConfirmPassword}
        onChangeText={setConfirmPassword}
      />

      <Text>Gender</Text>
      <View style={styles.genderRow}>
        {genderOptions.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.genderOption,
              Gender === option && styles.genderOptionSelected,
            ]}
            onPress={() => setGender(option)}
          >
            <Text
              style={
                Gender === option ? styles.genderTextSelected : undefined
              }
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.clearButton} onPress={clearForm}>
          <Text style={styles.buttonText}>Clear Form</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.registerButton}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>
      </View>

      <Image
        source={{
          uri: 'https://read.learnyard.com/content/images/size/w1000/2024/07/logo.png',
        }}
        style={styles.logo}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 4,
    padding: 8,
    marginBottom: 10,
    width: '100%',
    backgroundColor: '#fff',
  },
  genderRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  genderOption: {
    marginRight: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 4,
  },
  genderButton: {
    marginRight: 10,
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: '#ccc',
    borderWidth: 2,
    borderColor: 'transparent',
    borderRadius: 8,
  },
  genderOptionSelected: {
    backgroundColor: '#1edf28',
    borderColor: '#1edf28',
  },
  genderTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'space-between',
    width: '100%',
  },
  clearButton: {
    backgroundColor: '#ca1c1c',
    padding: 10,
    borderRadius: 4,
  },
  registerButton: {
    backgroundColor: '#1edf28',
    padding: 10,
    borderRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

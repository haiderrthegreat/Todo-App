import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Dimensions, Image, Platform 
} from 'react-native';
import React, { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Dropdown } from 'react-native-element-dropdown';

const { width, height } = Dimensions.get('window');
const scale = size => (width / 375) * size;
const verticalScale = size => (height / 812) * size;

const InputData = ({ navigation, route }) => {
  const { task, index, addTask } = route.params;

  // State Manage
  const [title, setTitle] = useState(task ? task.title : '');
  const [description, setDescription] = useState(task ? task.description : '');
  const [image, setImage] = useState(task ? task.image : null);
  const [date, setDate] = useState(task ? task.date : '');
  const [status, setStatus] = useState(task ? task.status : 'Active');
  const [showPicker, setShowPicker] = useState(false);

  // Dropdown data
  const statusOptions = [
    { label: 'Active', value: 'Active' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Rejected', value: 'Rejected' },
  ];

  // Permission for image library
  useEffect(() => {
    (async () => {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          alert('Permission denied for image library!');
        }
      }
    })();
  }, []);

  // Image picker
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // Date picker
  const handleDateChange = (event, selectedDate) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) {
      const formatted = `${selectedDate.getDate()}/${selectedDate.getMonth() + 1}/${selectedDate.getFullYear()}`;
      setDate(formatted);
    }
  };

  // Handle create 
  const handleCreate = () => {
    if (!title || !description || !image || !date || !status) {
      alert('All fields are required to fill!');
      return;
    }

    addTask({ title, description, image, date, status }, index);
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* image */}
      <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={styles.imagePlaceholder}>Upload Image</Text>
        )}
      </TouchableOpacity>

      {/* title */}
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        value={title}
        onChangeText={setTitle}
      />

      {/* description */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Enter task description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      {/* calandar date */}
      <Text style={styles.label}>Date</Text>
      <TouchableOpacity onPress={() => setShowPicker(true)}>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/YYYY"
          value={date}
          editable={false}
          pointerEvents="none"
        />
      </TouchableOpacity>
      {showPicker && (
        <DateTimePicker
          value={date ? new Date(date.split('/').reverse().join('-')) : new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}

      {/*  Dropdown Status */}
      <Text style={styles.label}>Status</Text>
      <Dropdown
        style={styles.dropdown}
        data={statusOptions}
        labelField="label"
        valueField="value"
        placeholder="Select status"
        value={status}
        onChange={item => setStatus(item.value)}
      />

      {/* create and update button */}
      <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
        <Text style={styles.buttonText}>{task ? 'Update Task' : 'Create Task'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: scale(20),
    backgroundColor: '#f0f4f7',
    justifyContent: 'center',
  },
  imagePicker: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: '#d9d9d9',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: verticalScale(20),
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: scale(50),
  },
  imagePlaceholder: {
    color: '#555',
    fontWeight: '500',
  },
  label: {
    fontSize: scale(16),
    fontWeight: '600',
    marginBottom: verticalScale(8),
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    padding: verticalScale(12),
    borderRadius: scale(12),
    fontSize: scale(16),
    marginBottom: verticalScale(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  descriptionInput: {
    minHeight: verticalScale(90),
    textAlignVertical: 'top',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: scale(12),
    paddingHorizontal: 12,
    height: verticalScale(55),
    marginBottom: verticalScale(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  createButton: {
    backgroundColor: '#007AFF',
    paddingVertical: verticalScale(15),
    borderRadius: scale(12),
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: scale(18),
    fontWeight: 'bold',
  },
});

export default InputData;

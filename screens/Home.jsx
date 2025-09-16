import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import { Dropdown } from 'react-native-element-dropdown';

const { width, height } = Dimensions.get('window');
const scale = size => (width / 375) * size;
const verticalScale = size => (height / 812) * size;

export default function Home({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  const addTask = (task, index = null) => {
    if (index !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[index] = task;
      setTasks(updatedTasks);
    } else {
      setTasks(prev => [...prev, task]);
    }
  };

  const deleteTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  const renderRightActions = (index) => (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => deleteTask(index)}
    >
      <Text style={styles.deleteButtonText}>Delete</Text>
    </TouchableOpacity>
  );

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending':
        return { backgroundColor: '#FFA500' };
      case 'Active':
        return { backgroundColor: '#007AFF' };
      case 'Completed':
        return { backgroundColor: '#28A745' };
      case 'Rejected':
        return { backgroundColor: '#FF3B30' };
      default:
        return { backgroundColor: '#ccc' };
    }
  };

  const filterOptions = [
    { label: 'All', value: 'All' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Active', value: 'Active' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Rejected', value: 'Rejected' },
  ];

  const filteredTasks = filter === "All" ? tasks : tasks.filter(task => task.status === filter);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appTitle}>Todo App</Text>
      </View>

      <ScrollView contentContainerStyle={styles.taskSection}>
        <Text style={styles.taskHeading}>Today's Task</Text>
        <View style={styles.filterContainer}>
          <Dropdown
            style={styles.dropdown}
            data={filterOptions}
            labelField="label"
            valueField="value"
            placeholder="Filter by status"
            value={filter}
            onChange={item => setFilter(item.value)}
          />
        </View>
        
        {filteredTasks.map((task, index) => (
          <Swipeable
            key={index}
            renderRightActions={() => renderRightActions(index)}
          >
            <View style={styles.taskCard}>
              <View style={styles.cardContent}>
                {task.image ? (
                  <Image source={{ uri: task.image }} style={styles.cardImage} />
                ) : (
                  <View style={styles.cardImagePlaceholder}>
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>IMG</Text>
                  </View>
                )}

                <View style={styles.textContainer}>
                  <Text style={styles.cardTitle}>{task.title}</Text>
                  <Text style={styles.cardDescription}>{task.description}</Text>
                  {task.date && <Text style={styles.cardDate}>📅 {task.date}</Text>}

                  {task.status && (
                    <View style={[styles.statusBadge, getStatusStyle(task.status)]}>
                      <Text style={styles.statusText}>{task.status}</Text>
                    </View>
                  )}
                </View>

                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => navigation.navigate('InputData', { addTask, task, index })}
                >
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Swipeable>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('InputData', { addTask })}
      >
        <Ionicons name="add" size={scale(24)} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: verticalScale(50),
  },
  header: {
    alignItems: 'center',
    marginBottom: verticalScale(10),
  },
  appTitle: {
    fontSize: scale(28),
    fontWeight: 'bold',
    color: '#333',
  },
  filterContainer: {
    marginBottom: verticalScale(10),
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: scale(12),
    paddingHorizontal: 12,
    height: verticalScale(45),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  taskSection: {
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(100),
  },
  taskHeading: {
    fontSize: scale(20),
    fontWeight: '600',
    color: '#333',
    textAlign: 'left',
    marginBottom: verticalScale(10),
  },
  taskCard: {
    backgroundColor: 'white',
    padding: scale(12),
    borderRadius: scale(12),
    marginBottom: verticalScale(15),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardImage: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(25),
    marginRight: scale(12),
  },
  cardImagePlaceholder: {
    width: scale(50),
    height: scale(50),
    borderRadius: scale(25),
    marginRight: scale(12),
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: scale(16),
    fontWeight: 'bold',
    marginBottom: verticalScale(2),
  },
  cardDescription: {
    fontSize: scale(14),
    color: '#555',
    marginBottom: verticalScale(2),
  },
  cardDate: {
    fontSize: scale(13),
    color: '#007AFF',
    fontWeight: '500',
  },
  statusBadge: {
    marginTop: verticalScale(5),
    paddingVertical: verticalScale(3),
    paddingHorizontal: scale(10),
    borderRadius: scale(8),
    alignSelf: 'flex-start',
  },
  statusText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: scale(12),
  },
  editButton: {
    backgroundColor: '#FFA500',
    paddingVertical: verticalScale(4),
    paddingHorizontal: scale(10),
    borderRadius: scale(8),
    marginLeft: scale(10),
  },
  editButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: scale(14),
  },
  addButton: {
    position: 'absolute',
    bottom: verticalScale(30),
    right: scale(30),
    backgroundColor: '#007AFF',
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    marginBottom: verticalScale(50),
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    width: scale(90),
    borderTopRightRadius: scale(12),
    borderBottomRightRadius: scale(12),
    marginBottom: verticalScale(15),
    height: '90%',
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: scale(14),
  },
});

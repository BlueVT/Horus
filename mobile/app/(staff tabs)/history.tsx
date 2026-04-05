import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, useColorScheme, ListRenderItemInfo } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors } from '../../constants/Colors';
import { fetchIncidentReports } from '../api/workApi';

interface IncidentReport {
  id: number;
  title: string;
  description: string; 
  incident_type: string; 
  severity: string; 
  location: {
    x: number | null; 
    y: number | null;  
    description: string; 
  };
  submitted_at: string; 
  updated_at: string; 
  reporter_email: string | null; 
  handler_email: string | null; 
  upvotes: number; 
  downvotes: number; 
  comment_count: number; 
  attachment: string | null; 
}

const PastAssignedTasks: React.FC = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];

  const [reports, setReports] = useState<IncidentReport[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function fetchData() {
        try {
          const result = await fetchIncidentReports();
          setReports(result);
        } catch (error) {
          console.error('Error fetching incident reports:', error);
        }
      }
      fetchData();
    }, [])
  );

  const renderItem = ({ item }: ListRenderItemInfo<IncidentReport>) => (
    <View style={[styles.taskItem, { backgroundColor: theme.background }]}>
      <Text style={[styles.taskTitle, { color: theme.text }]}>{item.title}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Description: ${item.description}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Incident Type: ${item.incident_type}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Severity: ${item.severity}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Submitted: ${item.submitted_at}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Updated: ${item.updated_at}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Reporter Email: ${item.reporter_email}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Handler Email: ${item.handler_email}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Upvotes: ${item.upvotes} | Downvotes: ${item.downvotes}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Comment Count: ${item.comment_count}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>{`Attachment: ${item.attachment}`}</Text>
      <Text style={[styles.taskStatus, { color: theme.text }]}>
        {`Location: (x: ${item.location.x}, y: ${item.location.y}) - ${item.location.description}`}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Incident History</Text>
        <View style={[styles.divider, { backgroundColor: theme.text }]} />
      </View>
      <FlatList
        data={reports}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.taskContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 15,
    paddingTop: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  divider: {
    height: 2,
    width: '80%',
    marginTop: 10,
  },
  taskContainer: {
    paddingHorizontal: 10,
    paddingTop: 50,
  },
  taskItem: {
    borderRadius: 5,
    padding: 15,
    marginBottom: 15,
    elevation: 5,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  taskStatus: {
    fontSize: 14,
    marginBottom: 4,
  },
});

export default PastAssignedTasks;
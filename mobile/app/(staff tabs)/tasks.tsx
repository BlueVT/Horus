import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, useColorScheme, ListRenderItemInfo, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors } from '../../constants/Colors';
import { fetchIncidentReports, fetchReportDetail, updateReportStatus } from '../api/workApi';

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  status: string;
  submittedDate: string;
  handlerEmail: string;
  location: string;
}

const transformStatus = (status: string): string => {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'in_review':
      return 'In Progress';
    case 'resolved':
      return 'Resolved';
    case 'rejected':
      return 'Rejected';
    default:
      return status;
  }
};

interface TaskListContainerProps {
  theme: typeof Colors.light;
}

const TaskListContainer: React.FC<TaskListContainerProps> = ({ theme }) => {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const filterOptions = ['All', 'Pending', 'In Progress', 'Resolved', 'Rejected'];

  const loadTasks = async () => {
    setIsLoading(true);
    try {
      const reports = await fetchIncidentReports();
      const tasksArray: TaskItem[] = await Promise.all(
        reports.map(async (report: any) => {
          const detail = await fetchReportDetail(report.id);
          return {
            id: report.id.toString(),
            title: detail.title,
            description: detail.description,
            status: transformStatus(detail.status),
            submittedDate: detail.submitted_at,
            handlerEmail: detail.handler_email,
            location: detail.location?.x + ',\n\t\t\t\t\t\t\t\t\t' + detail.location?.y,
          };
        })
      );
      setTasks(tasksArray);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const summary = {
    todo: tasks.length,
    inProgress: tasks.filter((task) => task.status === 'In Progress').length,
    done: tasks.filter((task) => task.status === 'Resolved').length,
  };

  const handleStatusUpdate = async (
    taskId: string,
    newStatus: 'in_review' | 'resolved' | 'rejected'
  ) => {
    try {
      const numericId = parseInt(taskId, 10);
      await updateReportStatus(numericId, newStatus);
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, status: transformStatus(newStatus) } : task
        )
      );
      setEditingTaskId(null);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.text} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.summaryContainer, { backgroundColor: theme.chart }]}>
        <View style={styles.summaryBox}>
          <Text style={[styles.summaryText, { color: theme.chartText }]}>
            Tasks: {summary.todo}
          </Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={[styles.summaryText, { color: theme.chartText }]}>
            In Progress: {summary.inProgress}
          </Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={[styles.summaryText, { color: theme.chartText }]}>
            Done: {summary.done}
          </Text>
        </View>
      </View>

      <View style={styles.filterBar}>
        {filterOptions.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.filterOption,
              {
                backgroundColor: filter === option ? theme.tabIconDefault : theme.chart,
              },
            ]}
            onPress={() => setFilter(option)}
          >
            <Text style={[styles.filterOptionText, { color: theme.chartText }]}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={tasks.filter((task) => (filter === 'All' ? true : task.status === filter))}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.taskContainer}
        renderItem={({ item }: ListRenderItemInfo<TaskItem>) => (
          <View style={[styles.taskItem, { backgroundColor: theme.background }]}>
            <Text style={[styles.taskTitle, { color: theme.text }]}>{item.title}</Text>
            <Text style={[styles.taskDescription, { color: theme.text }]}>
              {`Description: ${item.description}`}
            </Text>
            <Text style={[styles.taskHandlerEmail, { color: theme.text }]}>
              {`Handler Email: ${item.handlerEmail}`}
            </Text>
            <Text style={[styles.taskLocation, { color: theme.text }]}>
              {`Location: ${item.location}`}
            </Text>
            <Text style={[styles.taskStatus, { color: theme.text }]}>{`Status: ${item.status}`}</Text>
            <Text style={[styles.taskSubmittedDate, { color: theme.text }]}>{`Submitted: ${item.submittedDate}`}</Text>
            {editingTaskId === item.id ? (
              <View style={styles.statusOptionsContainer}>
                <TouchableOpacity
                  style={styles.statusOptionButton}
                  onPress={() => handleStatusUpdate(item.id, 'in_review')}
                >
                  <Text style={styles.statusOptionText}>In Progress</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.statusOptionButton}
                  onPress={() => handleStatusUpdate(item.id, 'resolved')}
                >
                  <Text style={styles.statusOptionText}>Resolved</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.statusOptionButton}
                  onPress={() => handleStatusUpdate(item.id, 'rejected')}
                >
                  <Text style={styles.statusOptionText}>Rejected</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.changeStatusButton}
                onPress={() => setEditingTaskId(item.id)}
              >
                <Text
                  style={[
                    styles.changeStatusButtonText,
                    { color: theme.background, backgroundColor: theme.text },
                  ]}
                >
                  Change Status
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
};

const AssignedTasks: React.FC = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Assigned Tasks</Text>
        <View style={[styles.divider, { backgroundColor: theme.text }]} />
      </View>

      <TaskListContainer theme={theme} />
    </View>
  );
};

const styles = StyleSheet.create({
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
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderRadius: 5,
    marginHorizontal: 10,
    marginVertical: 10,
    elevation: 5,
  },
  summaryBox: {
    flex: 1,
    alignItems: 'center',
    padding: 5,
    marginHorizontal: 5,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 10,
    marginBottom: 10,
    paddingVertical: 10,
  },
  filterOption: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  filterOptionText: {
    fontWeight: 'bold',
    fontSize: 10,
  },
  taskContainer: {
    paddingHorizontal: 10,
    paddingBottom: 50,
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
  taskDescription: {
    fontSize: 14,
    marginBottom: 4,
  },
  taskHandlerEmail: {
    fontSize: 14,
    marginBottom: 4,
  },
  taskLocation: {
    fontSize: 14,
    marginBottom: 4,
  },
  taskStatus: {
    fontSize: 14,
    marginBottom: 4,
  },
  taskSubmittedDate: {
    fontSize: 14,
  },
  changeStatusButton: {
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  changeStatusButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    padding: 4,
  },
  statusOptionsContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  statusOptionButton: {
    marginRight: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    backgroundColor: '#007AFF',
  },
  statusOptionText: {
    color: '#fff',
    fontSize: 14,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AssignedTasks;
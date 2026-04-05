import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, useColorScheme, Dimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors } from '../../constants/Colors';
import {
  BarChart,
  PieChart,
  ProgressChart,
} from 'react-native-chart-kit';
import {
  fetchReports,
  fetchIncidentTypeDistribution,
  fetchSeverityDistribution,
  fetchStatusDistribution,
  fetchScoreAverages,
  fetchTaskCompletionRate,
  fetchTopIncidentTypes,
  fetchHandlerPerformance,
  fetchAssignmentLoad,
} from '../api/workApi';

const screenWidth = Dimensions.get('window').width;

const chartConfig = {
  backgroundColor: '#FFDBB6',
  backgroundGradientFrom: '#FFDBB6',
  backgroundGradientTo: '#FFDBB6',
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  barPercentage: 0.5,
};

const Analytics: React.FC = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];

  const [apiData, setApiData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      const fetchData = async () => {
        setLoading(true);
        try {
          const reports = await fetchReports();
          const incidentTypeDistribution = await fetchIncidentTypeDistribution();
          const severityDistribution = await fetchSeverityDistribution();
          const statusDistribution = await fetchStatusDistribution();
          const scoreAverages = await fetchScoreAverages();
          const taskCompletionRate = await fetchTaskCompletionRate();
          const topIncidentTypes = await fetchTopIncidentTypes();
          const handlerPerformance = await fetchHandlerPerformance();
          const assignmentLoad = await fetchAssignmentLoad();

          if (isActive) {
            setApiData({
              reports,
              incidentTypeDistribution,
              severityDistribution,
              statusDistribution,
              scoreAverages,
              taskCompletionRate,
              topIncidentTypes,
              handlerPerformance,
              assignmentLoad,
            });
          }
        } catch (err: any) {
          if (isActive) {
            setError(err.message || 'An error occurred while fetching API data.');
          }
        } finally {
          if (isActive) setLoading(false);
        }
      };
      fetchData();
      return () => {
        isActive = false;
      };
    }, [])
  );

  // Process API data
  const incidentTypeData = apiData?.incidentTypeDistribution?.data || [];
  const itLabels = incidentTypeData.map((item: any) => item.incident_type);
  const itCounts = incidentTypeData.map((item: any) => item.count);

  const severityData = apiData?.severityDistribution?.data || [];
  const seLabels = severityData.map((item: any) => item.severity);
  const seCounts = severityData.map((item: any) => item.count);

  const statusData = apiData?.statusDistribution?.data || [];
  const statusLabels = statusData.map((item: any) => item.status);
  const statusCounts = statusData.map((item: any) => item.count);

  // Average Scores (assumed normalized to 0-1; adjust if necessary)
  const scoreAverages = apiData?.scoreAverages;
  const avgCredibility = scoreAverages?.avg_credibility || 0;
  const avgSeriousness = scoreAverages?.avg_seriousness || 0;

  const taskCompletion = apiData?.taskCompletionRate;
  const completionRate = taskCompletion?.completion_rate_percent || 0;

  const topIncidentTypesData = apiData?.topIncidentTypes || [];
  const topLegend = topIncidentTypesData.map((item: any) => item.incident_type);
  const topCounts = topIncidentTypesData.map((item: any) => item.count);

  const handlerPerformanceData = apiData?.handlerPerformance || [];
  const handlerLabels = handlerPerformanceData.map((item: any) => item.handler);
  const handlerCounts = handlerPerformanceData.map((item: any) => item.reports_handled);

  const assignmentLoadData = apiData?.assignmentLoad || [];
  const assignmentLabels = assignmentLoadData.map((item: any) => item.user);
  const assignmentCounts = assignmentLoadData.map((item: any) => item.tasks_assigned);

  // Helper: assign a color for each segment.
  const defaultColors = ['blue', 'green', 'red', 'purple', 'yellow', 'pink', 'gold', 'violet', 'brown'];
  const getColor = (index: number) => defaultColors[index % defaultColors.length];

  const sections = [
    // 1. Incident Type Distribution as a PieChart
    <View key="incidentType" style={styles.section}>
      <Text style={[styles.chartTitle, { color: theme.chartText }]}>Incident Type Distribution</Text>
      {itLabels.length > 0 ? (
        <PieChart
          data={itLabels.map((label: string, index: number) => ({
            name: label,
            population: itCounts[index],
            color: getColor(index),
            legendFontColor: theme.chartText,
            legendFontSize: 12,
          }))}
          width={screenWidth - 50}
          height={220}
          chartConfig={{ color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})` }}
          accessor="population"
          backgroundColor="#FFDBB6"
          paddingLeft="15"
          style={styles.chart}
        />
      ) : (
        <Text style={{ color: theme.chartText }}>Loading Incident Type Distribution...</Text>
      )}
    </View>,

    // 2. Severity Distribution as a PieChart
    <View key="severity" style={styles.section}>
      <Text style={[styles.chartTitle, { color: theme.chartText }]}>Severity Distribution</Text>
      {seLabels.length > 0 ? (
        <PieChart
          data={seLabels.map((label: string, index: number) => ({
            name: label,
            population: seCounts[index],
            color: getColor(index),
            legendFontColor: theme.chartText,
            legendFontSize: 12,
          }))}
          width={screenWidth - 50}
          height={220}
          chartConfig={{ color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})` }}
          accessor="population"
          backgroundColor="#FFDBB6"
          paddingLeft="15"
          style={styles.chart}
        />
      ) : (
        <Text style={{ color: theme.chartText }}>Loading Severity Distribution...</Text>
      )}
    </View>,

    // 3. Status Distribution as a BarChart
    <View key="status" style={styles.section}>
      <Text style={[styles.chartTitle, { color: theme.chartText }]}>Status Distribution</Text>
      {statusLabels.length > 0 ? (
        <BarChart
          data={{
            labels: statusLabels,
            datasets: [{ data: statusCounts }],
          }}
          width={screenWidth - 50}
          height={220}
          chartConfig={chartConfig}
          style={styles.chart}
        />
      ) : (
        <Text style={{ color: theme.chartText }}>Loading Status Distribution...</Text>
      )}
    </View>,

    // 4. Average Scores with ProgressChart
    <View key="averageScores" style={styles.section}>
      <Text style={[styles.chartTitle, { color: theme.chartText }]}>Average Scores</Text>
      {scoreAverages ? (
        <ProgressChart
          data={{
            labels: ['Credibility', 'Seriousness'],
            data: [avgCredibility, avgSeriousness],
          }}
          width={screenWidth - 100}
          height={220}
          chartConfig={chartConfig}
          style={styles.progressChart}
        />
      ) : (
        <Text style={{ color: theme.chartText }}>Loading Average Scores...</Text>
      )}
    </View>,

    // 5. Task Completion Rate with ProgressChart
    <View key="taskCompletionRate" style={styles.section}>
      <Text style={[styles.chartTitle, { color: theme.chartText }]}>Task Completion Rate</Text>
      {taskCompletion ? (
        <ProgressChart
          data={{
            labels: ['Completion'],
            data: [completionRate / 100],
          }}
          width={screenWidth - 80}
          height={220}
          chartConfig={chartConfig}
          style={styles.progressChart}
        />
      ) : (
        <Text style={{ color: theme.chartText }}>Loading Task Completion Rate...</Text>
      )}
    </View>,

    // 6. Top 5 Incident Types as a PieChart
    <View key="topIncidentTypes" style={styles.section}>
      <Text style={[styles.chartTitle, { color: theme.chartText }]}>Top 5 Incident Types</Text>
      {topIncidentTypesData.length > 0 ? (
        <PieChart
          data={topLegend.map((label: string, index: number) => ({
            name: label,
            population: topCounts[index],
            color: getColor(index),
            legendFontColor: theme.chartText,
            legendFontSize: 12,
          }))}
          width={screenWidth - 50}
          height={220}
          chartConfig={{ color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})` }}
          accessor="population"
          backgroundColor="#FFDBB6"
          paddingLeft="15"
          style={styles.chart}
        />
      ) : (
        <Text style={{ color: theme.chartText }}>Loading Top 5 Incident Types...</Text>
      )}
    </View>,

    // 7. Handler Performance as a BarChart
    <View key="handlerPerformance" style={styles.section}>
      <Text style={[styles.chartTitle, { color: theme.chartText }]}>Handler Performance</Text>
      {handlerLabels.length > 0 ? (
        <BarChart
          data={{
            labels: handlerLabels,
            datasets: [{ data: handlerCounts }],
          }}
          width={screenWidth - 50}
          height={220}
          chartConfig={chartConfig}
          style={styles.chart}
        />
      ) : (
        <Text style={{ color: theme.chartText }}>Loading Handler Performance...</Text>
      )}
    </View>,

    // 8. Assignment Load remains as a BarChart.
    // <View key="assignmentLoad" style={styles.section}>
    //   <Text style={[styles.chartTitle, { color: theme.chartText }]}>Assignment Load</Text>
    //   {assignmentLabels.length > 0 ? (
    //     <BarChart
    //       data={{
    //         labels: assignmentLabels,
    //         datasets: [{ data: assignmentCounts }],
    //       }}
    //       width={screenWidth - 50}
    //       height={220}
    //       chartConfig={chartConfig}
    //       style={styles.chart}
    //     />
    //   ) : (
    //     <Text style={{ color: theme.chartText }}>Loading Assignment Load...</Text>
    //   )}
    // </View>,
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Analytics</Text>
        <View style={[styles.divider, { backgroundColor: theme.text }]} />
      </View>
      {error && <Text style={[styles.errorText, { color: 'red' }]}>{error}</Text>}
      {loading && <Text style={{ color: theme.text, textAlign: 'center' }}>Loading data...</Text>}
      <FlatList
        data={sections}
        renderItem={({ item }) => <View style={styles.chartItem}>{item}</View>}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.dashboardContainer}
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
  dashboardContainer: {
    paddingHorizontal: 10,
    paddingTop: 20,
    paddingBottom: 30,
  },
  chartItem: {
    marginBottom: 30,
    alignItems: 'center',
  },
  section: {
    width: screenWidth - 40,
    padding: 10,
    backgroundColor: '#FFDBB6',
    borderRadius: 5,
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  chart: {
    borderRadius: 5,
    marginVertical: 10,
  },
  progressChart: {
    borderRadius: 5,
    marginRight: -30,
    marginVertical: 10,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
  },
});

export default Analytics;

import React, { useState, useRef, useCallback } from 'react';
import { Text, FlatList, StyleSheet, TouchableOpacity, View, useColorScheme } from 'react-native';
import { createVideoPlayer, VideoView } from 'expo-video';
import { Image } from 'expo-image';
import { Colors } from '../../constants/Colors';
import { useRouter } from 'expo-router';
import { fetchReports, voteOnReport } from '../api/workApi';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useFocusEffect } from '@react-navigation/native';

const detectMediaType = (url: string): 'image' | 'video' | 'unknown' => {
  if (!url) return 'unknown';
  const lowerUrl = url.toLowerCase();
  if (
    lowerUrl.endsWith('.mp4') ||
    lowerUrl.endsWith('.mov') ||
    lowerUrl.endsWith('.avi') ||
    lowerUrl.endsWith('.webm')
  ) {
    return 'video';
  }
  if (
    lowerUrl.endsWith('.jpg') ||
    lowerUrl.endsWith('.jpeg') ||
    lowerUrl.endsWith('.png') ||
    lowerUrl.endsWith('.gif') ||
    lowerUrl.endsWith('.bmp') ||
    lowerUrl.endsWith('.webp')
  ) {
    return 'image';
  }

  return 'unknown';
};

export interface DashboardItem {
  id: string;
  title: string;
  description: string;
  mediaType: 'image' | 'video' | 'unknown';
  mediaUrl: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  location: {
    x: number;
    y: number;
  };
  isUpvoted: boolean;
  isDownvoted: boolean;
}

const Dashboard: React.FC = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<DashboardItem[]>([]);
  const videoPlayersRef = useRef<Map<string, any>>(new Map());

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        try {
          const reports = await fetchReports();
          const reportsData: DashboardItem[] = reports.incidents_in_review.map(
            (report: any) => ({
              id: report.id,
              title: report.title,
              description: report.description,
              mediaType: detectMediaType(report.attachment),
              mediaUrl: report.attachment || '',
              upvotes: report.upvotes || 0,
              downvotes: report.downvotes || 0,
              commentCount: report.comment_count || 0,
              location: {
                x:
                  typeof report.location.x === 'number'
                    ? report.location.x
                    : parseFloat(report.location.x),
                y:
                  typeof report.location.y === 'number'
                    ? report.location.y
                    : parseFloat(report.location.y),
              },
              isUpvoted: false,
              isDownvoted: false,
            })
          );
          setDashboardData(reportsData);
        } catch (error) {
          console.error('Error fetching dashboard data:', error);
        }
      };

      fetchData();
    }, [])
  );

  const handleVote = async (item: DashboardItem, type: 'upvote' | 'downvote') => {
    try {
      const result = await voteOnReport(parseInt(item.id), type);
      if (result?.message) {
        setDashboardData(prevData =>
          prevData.map(dashboardItem =>
            dashboardItem.id === item.id
              ? {
                  ...dashboardItem,
                  isUpvoted: type === 'upvote',
                  isDownvoted: type === 'downvote',
                  upvotes:
                    type === 'upvote'
                      ? dashboardItem.upvotes + 1
                      : dashboardItem.isUpvoted
                      ? dashboardItem.upvotes - 1
                      : dashboardItem.upvotes,
                  downvotes:
                    type === 'downvote'
                      ? dashboardItem.downvotes + 1
                      : dashboardItem.isDownvoted
                      ? dashboardItem.downvotes - 1
                      : dashboardItem.downvotes,
                }
              : dashboardItem
          )
        );
      }
    } catch (error) {
      console.error(`${type} failed`, error);
    }
  };

  // Render each dashboard item similar to HomeScreen
  const renderItem = ({ item }: { item: DashboardItem }) => (
    <TouchableOpacity
      style={[styles.dashboardItem, { backgroundColor: theme.background }]}
      onPress={() => {
        // Pause any playing videos before navigating
        videoPlayersRef.current.forEach(player => player.pause());
        router.push({
          pathname: '/(screens)/incidentScreen',
          params: {
            id: parseInt(item.id),
            title: item.title,
            description: item.description,
            mediaType: item.mediaType,
            mediaUrl: item.mediaUrl,
            lat: parseInt(item.location.x.toString()),
            long: parseInt(item.location.y.toString()),
          },
        });
      }}
    >
      <Text style={[styles.dashboardTitle, { color: theme.text }]}>{item.title}</Text>
      <Text style={[styles.dashboardDescription, { color: theme.text }]}>{item.description}</Text>
      {item.mediaType === 'video' && item.mediaUrl ? (
        (() => {
          const player = createVideoPlayer(item.mediaUrl);
          player.staysActiveInBackground = false;
          videoPlayersRef.current.set(item.id, player);
          return (
            <VideoView
              style={styles.media}
              player={player}
              allowsFullscreen
              allowsPictureInPicture
            />
          );
        })()
      ) : item.mediaType === 'image' && item.mediaUrl ? (
        <Image
          source={item.mediaUrl}
          style={styles.media}
          contentFit="cover"
          transition={1000}
        />
      ) : null}
      <View style={styles.dashboardFooter}>
        <IconSymbol
          size={28}
          color={item.isUpvoted ? 'green' : theme.icon2}
          name="arrowtriangle.up"
          onPress={() => handleVote(item, 'upvote')}
          style={{ marginLeft: 20 }}
        />
        <IconSymbol
          size={28}
          color={item.isDownvoted ? 'red' : theme.icon2}
          name="arrowtriangle.down"
          onPress={() => handleVote(item, 'downvote')}
          style={{ marginLeft: 20 }}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Dashboard</Text>
        <View style={[styles.divider, { backgroundColor: theme.text }]} />
      </View>
      <FlatList
        data={dashboardData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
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
  },
  dashboardItem: {
    borderRadius: 5,
    padding: 15,
    marginBottom: 15,
    elevation: 5,
  },
  dashboardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  dashboardDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  media: {
    width: '100%',
    height: 200,
    borderRadius: 5,
    marginTop: 10,
  },
  dashboardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
});

export default Dashboard;
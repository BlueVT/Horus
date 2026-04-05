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

export interface FeedItem {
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

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];
  const router = useRouter();
  const [feedData, setFeedData] = useState<FeedItem[]>([]);
  const videoPlayersRef = useRef<Map<string, any>>(new Map());

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        try {
          const reports = await fetchReports();
          const reportsFeedData: FeedItem[] = reports.incidents_in_review.map((report: any) => ({
            id: report.id,
            title: report.title,
            description: report.description,
            mediaType: detectMediaType(report.attachment),
            mediaUrl: report.attachment || '',
            upvotes: report.upvotes || 0,
            downvotes: report.downvotes || 0,
            commentCount: report.comment_count || 0,
            location: {
              x: typeof report.location.x === 'number' ? report.location.x : parseFloat(report.location.x),
              y: typeof report.location.y === 'number' ? report.location.y : parseFloat(report.location.y),
            },
            isUpvoted: false,
            isDownvoted: false,
          }));
          setFeedData(reportsFeedData);
        } catch (error) {
          console.error('Error fetching reports:', error);
        }
      };

      fetchData();
    }, [])
  );

  const handleVote = async (item: FeedItem, type: 'upvote' | 'downvote') => {
    try {
      const result = await voteOnReport(parseInt(item.id), type);
      if (result?.message) {
        setFeedData(prevData =>
          prevData.map(feedItem =>
            feedItem.id === item.id
              ? {
                  ...feedItem,
                  isUpvoted: type === 'upvote',
                  isDownvoted: type === 'downvote',
                  upvotes: type === 'upvote' ? feedItem.upvotes + 1 : feedItem.isUpvoted ? feedItem.upvotes - 1 : feedItem.upvotes,
                  downvotes: type === 'downvote' ? feedItem.downvotes + 1 : feedItem.isDownvoted ? feedItem.downvotes - 1 : feedItem.downvotes,
                }
              : feedItem
          )
        );
      }
    } catch (error) {
      console.error(`${type} failed`, error);
    }
  };

  const renderItem = ({ item }: { item: FeedItem }) => (
    <TouchableOpacity
      style={[styles.feedItem, { backgroundColor: theme.background }]}
      onPress={() => {
        videoPlayersRef.current.forEach(player => player.pause());
        router.push({
          pathname: '/(screens)/incidentScreen',
          params: { id: parseInt(item.id), title: item.title, description: item.description, mediaType: item.mediaType, mediaUrl: item.mediaUrl, lat: parseInt(item.location.x.toString()), long: parseInt(item.location.y.toString()) },
        });
      }}
    >
      <Text style={[styles.feedTitle, { color: theme.text }]}>{item.title}</Text>
      <Text style={[styles.feedDescription, { color: theme.text }]}>{item.description}</Text>
      {item.mediaType === 'video' && item.mediaUrl ? (
        (() => {
          const player = createVideoPlayer(item.mediaUrl);
          player.staysActiveInBackground = false;
          videoPlayersRef.current.set(item.id, player);
          return <VideoView style={styles.media} player={player} allowsFullscreen allowsPictureInPicture />;
        })()
      ) : item.mediaType === 'image' && item.mediaUrl ? (
        <Image source={item.mediaUrl} style={styles.media} contentFit="cover" transition={1000} />
      ) : null}
      <View style={styles.feedFooter}>
        <IconSymbol size={28} color={item.isUpvoted ? 'green' : theme.icon2} name="arrowtriangle.up" onPress={() => handleVote(item, 'upvote')} style={{ marginLeft: 20 }} />
        <IconSymbol size={28} color={item.isDownvoted ? 'red' : theme.icon2} name="arrowtriangle.down" onPress={() => handleVote(item, 'downvote')} style={{ marginLeft: 20 }} />
      </View>
    </TouchableOpacity>
  );

  return <FlatList data={feedData} renderItem={renderItem} keyExtractor={item => item.id} contentContainerStyle={styles.feedContainer} />;
}

const styles = StyleSheet.create({
  feedContainer: { paddingHorizontal: 10, paddingTop: 50 },
  feedItem: { borderRadius: 5, padding: 15, marginBottom: 15, elevation: 5 },
  feedTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  feedDescription: { fontSize: 14, lineHeight: 20, marginBottom: 10 },
  media: { width: '100%', height: 200, borderRadius: 5, marginTop: 10 },
  feedFooter: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10 },
});

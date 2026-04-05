import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, useColorScheme } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { createVideoPlayer, VideoView } from 'expo-video';
import { Image } from 'expo-image';
import MapView, { Marker } from 'react-native-maps';
import { Colors } from '../../constants/Colors';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { voteOnReport, addComment, fetchReportDetail } from '../api/workApi';

interface Comment {
  user_id: number;
  comment: string;
}

interface ReportLocation {
  x: number;
  y: number;
  description: string;
}

type VideoPlayer = {
  playing: boolean;
  loop: boolean;
  allowsExternalPlayback: boolean;
  audioMixingMode: any;
  staysActiveInBackground: boolean;
  pause: () => void;
  // Add other expected properties in the future
};

export default function IncidentScreen() {
  const { id, title, description, mediaType, mediaUrl } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme || 'light'];

  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [areCommentsVisible, setAreCommentsVisible] = useState(true);
  
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [isDownvoted, setIsDownvoted] = useState(false);

  const [upvoteCount, setUpvoteCount] = useState(0);
  const [downvoteCount, setDownvoteCount] = useState(0);
  const [reportLocation, setReportLocation] = useState<ReportLocation | null>(null);
  const videoPlayerRef = useRef<VideoPlayer | null>(null);

  const toggleCommentsVisibility = () => {
    setAreCommentsVisible(!areCommentsVisible);
  };

  const handleAddComment = async () => {
    if (newComment.trim()) {
      try {
        const response = await addComment(parseInt(id.toString()), newComment);
        setComments([...comments, { user_id: response.comment.user_id, comment: response.comment.comment }]);
        setNewComment('');
      } catch (error) {
        console.error("Error adding comment:", error);
      }
    }
  };

  const handleUpVote = async () => {
    try {
      const result = await voteOnReport(parseInt(id.toString()), 'upvote');
      if (result?.message) {
        if (!isUpvoted) {
          setUpvoteCount(prev => prev + 1);
          if (isDownvoted) {
            setDownvoteCount(prev => Math.max(prev - 1, 0));
          }
        }
        setIsUpvoted(true);
        setIsDownvoted(false);
      }
    } catch (error) {
      console.error("Upvote failed", error);
    }
  };

  const handleDownVote = async () => {
    try {
      const result = await voteOnReport(parseInt(id.toString()), 'downvote');
      if (result?.message) {
        if (!isDownvoted) {
          setDownvoteCount(prev => prev + 1);
          if (isUpvoted) {
            setUpvoteCount(prev => Math.max(prev - 1, 0));
          }
        }
        setIsDownvoted(true);
        setIsUpvoted(false);
      }
    } catch (error) {
      console.error("Downvote failed", error);
    }
  };

  const renderMedia = () => {
    if (mediaType === 'video' && mediaUrl) {
      if (!videoPlayerRef.current) {
        videoPlayerRef.current = createVideoPlayer(mediaUrl.toString());
        videoPlayerRef.current.staysActiveInBackground = false;
        videoPlayerRef.current.pause();
      }
      return (
        <VideoView
          style={styles.media}
          player={videoPlayerRef.current}
          allowsFullscreen
          allowsPictureInPicture
        />
      );
    }

    if (mediaType === 'image' && mediaUrl) {
      return (
        <Image
          source={mediaUrl}
          style={styles.media}
          contentFit="cover"
          transition={1000}
        />
      );
    }

    return <Text style={[styles.noMediaText, { color: theme.text }]}>No media available</Text>;
  };

  // Clean up on unmount: pause and nullify the video player.
  useEffect(() => {
    return () => {
      if (videoPlayerRef.current) {
        videoPlayerRef.current.pause();
        videoPlayerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    async function fetchDetail() {
      try {
        const detail = await fetchReportDetail(parseInt(id.toString()));
        if (detail) {
          if (detail.location) {
            setReportLocation(detail.location);
          }
          if (detail.comments) {
            setComments(
              detail.comments.map((item: any) => ({
                user_id: item.user_id,
                comment: item.comment,
              }))
            );
          }
          if (detail.votes) {
            setUpvoteCount(detail.votes.upvotes);
            setDownvoteCount(detail.votes.downvotes);
          }
        }
      } catch (error) {
        console.error("Error fetching report detail:", error);
      }
    }
    fetchDetail();
  }, [id]);

  const renderCommentsSection = () => {
    if (!areCommentsVisible) return null;
    return (
      <>
        <Text style={[styles.commentsTitle, { color: theme.text }]}>Comments:</Text>
        <FlatList
          data={comments}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <Text style={[styles.comment, { color: theme.text }]}>
              {item.user_id}: {item.comment}
            </Text>
          )}
        />
        <View style={styles.commentInputContainer}>
          <TextInput
            style={[styles.input, { borderColor: theme.tint, color: theme.text }]}
            placeholder="Add a comment..."
            placeholderTextColor={theme.text}
            value={newComment}
            onChangeText={setNewComment}
          />
          <IconSymbol
            size={30}
            color={theme.icon2}
            name="paperplane.fill"
            onPress={handleAddComment}
            style={styles.paperPlaneIcon}
          />
        </View>
      </>
    );
  };

  const renderItem = ({ item }: { item: any }) => {
    switch (item.type) {
      case 'header':
        return (
          <View>
            <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
            <Text style={[styles.description, { color: theme.text }]}>{description}</Text>
          </View>
        );
      case 'media':
        return renderMedia();
      case 'actionicons':
        return (
          <View style={styles.iconRow}>
            <View style={styles.iconContainer}>
              <IconSymbol
                size={28}
                color={theme.icon2}
                name={areCommentsVisible ? "message.fill" : "message"}
                onPress={toggleCommentsVisibility}
                style={{ marginLeft: 20 }}
              />
              <View style={styles.voteContainer}>
                <IconSymbol
                  size={28}
                  color={isUpvoted ? 'green' : theme.icon2}
                  name="arrowtriangle.up"
                  onPress={handleUpVote}
                  style={{ marginLeft: 20 }}
                />
                {/* <Text style={[styles.voteCount, { color: theme.text }]}>{upvoteCount}</Text> */}
              </View>
              <View style={styles.voteContainer}>
                <IconSymbol
                  size={28}
                  color={isDownvoted ? 'red' : theme.icon2}
                  name="arrowtriangle.down"
                  onPress={handleDownVote}
                  style={{ marginLeft: 20 }}
                />
                {/* <Text style={[styles.voteCount, { color: theme.text }]}>{downvoteCount}</Text> */}
              </View>
            </View>
          </View>
        );
      case 'map':
        return (
          <View style={styles.mapSection}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Incident Map:</Text>
            {reportLocation ? (
              <MapView
                style={styles.mapView}
                initialRegion={{
                  latitude: reportLocation.x,
                  longitude: reportLocation.y,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                }}
              >
                <Marker
                  coordinate={{
                    latitude: reportLocation.x,
                    longitude: reportLocation.y,
                  }}
                  title="Incident Location"
                  description={reportLocation.description}
                />
              </MapView>
            ) : (
              <Text style={{ color: theme.text }}>Location not available</Text>
            )}
          </View>
        );
      case 'comments':
        return renderCommentsSection();
      default:
        return null;
    }
  };

  const data = [
    { type: 'header' },
    { type: 'media' },
    { type: 'actionicons' },
    { type: 'map' },
    { type: 'comments' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={data}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, backgroundColor: theme.background }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 1 },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 20, marginBottom: 20 },
  media: { width: '100%', height: 200, borderRadius: 10, marginBottom: 16 },
  noMediaText: { fontSize: 16, textAlign: 'center', marginBottom: 16 },
  commentsTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 16 },
  comment: { fontSize: 14, margin: 5 },
  input: { borderWidth: 1, padding: 8, marginVertical: 8, borderRadius: 4, flex: 1 },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  voteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voteCount: {
    fontSize: 16,
    marginLeft: 4,
  },
  commentInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 8,
    borderRadius: 5,
  },
  paperPlaneIcon: {
    marginLeft: 8,
  },
  mapSection: {
    marginTop: 16,
    marginBottom: 32,
  },
  mapView: {
    width: '100%',
    height: 200,
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
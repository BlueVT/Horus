import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight } from 'expo-symbols';
import React from 'react';
import { OpaqueColorValue, StyleProp, ViewStyle, GestureResponderEvent } from 'react-native';

// Add your SFSymbol to MaterialIcons mappings here.
const MAPPING = {
  // See MaterialIcons here: https://icons.expo.fyi
  // See SF Symbols in the SF Symbols app on Mac or search online
  'house.fill': 'home',
  'exclamationmark.octagon.fill': 'report',
  'rectangle.3.offgrid.fill': 'dashboard',
  'chevron.right': 'chevron-right',
  'chart.bar.fill': 'bar-chart',
  'paperplane.fill': 'send',
  'camera.fill': 'camera',
  'person.fill': 'person',
  'suit.heart.fill': 'favorite',
  'suit.heart': 'favorite-border',
  // 'bookmark.fill': 'bookmark',
  // 'bookmark': 'bookmark-border',
  'message.fill': 'message',
  'message': 'message',
  'film.fill': 'movie',
  'pin.fill': 'place',
  'pin': 'place',
  'arrowtriangle.up':'arrow-circle-up',
  'arrowtriangle.down':'arrow-circle-down',
  'list.bullet': 'task',
  'map': 'map',
} as Partial<
  Record<
    import('expo-symbols').SymbolViewProps['name'],
    React.ComponentProps<typeof MaterialIcons>['name']
  >
>;

export type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SFSymbols on iOS, and MaterialIcons on Android and web. This ensures a consistent look across platforms, and optimal resource usage.
 *
 * Icon `name`s are based on SFSymbols and require manual mapping to MaterialIcons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight,
  onPress, // Added onPress prop
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
  onPress?: (event: GestureResponderEvent) => void; // Define onPress as a function
}) {
  return (
    <MaterialIcons
      color={color}
      size={size}
      name={MAPPING[name]}
      style={style}
      onPress={onPress} // Pass the onPress to MaterialIcons
    />
  );
}
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { HomeScreen } from '../screens/HomeScreen';
import { ScanScreen } from '../screens/ScanScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { colors } from '../theme';

export type RootTabParamList = {
  Home: undefined;
  Scan: undefined;
  Historique: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.sand,
    card: colors.white,
    text: colors.navy,
    border: colors.sand,
  },
};

const iconMap: Record<keyof RootTabParamList, keyof typeof Feather.glyphMap> = {
  Home: 'home',
  Scan: 'camera',
  Historique: 'clock',
};

export const RootNavigator = () => (
  <NavigationContainer theme={theme}>
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.stone,
        tabBarStyle: {
          backgroundColor: colors.white,
        },
        tabBarIcon: ({ color, size }) => (
          <Feather name={iconMap[route.name as keyof RootTabParamList]} color={color} size={size} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Tableau de bord' }} />
      <Tab.Screen name="Scan" component={ScanScreen} />
      <Tab.Screen name="Historique" component={HistoryScreen} />
    </Tab.Navigator>
  </NavigationContainer>
);

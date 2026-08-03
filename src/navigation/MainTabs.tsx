import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { colors, fontFamily, fontSize } from '@/design';
import { TabHomeIcon, TabPlanningIcon, TabSettingsIcon, TabStatsIcon } from '@/icons';
import { HomeScreen } from '@/screens/home/HomeScreen';
import { PlanningScreen } from '@/screens/planning/PlanningScreen';
import { StatsScreen } from '@/screens/stats/StatsScreen';
import type { MainTabParamList } from './types';
import { SettingsNavigator } from './SettingsNavigator';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.ink,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarLabelStyle: { fontFamily: fontFamily.semiBold, fontSize: fontSize.micro },
        tabBarStyle: { borderTopColor: colors.borderLight },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, size }) => <TabHomeIcon color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Planning"
        component={PlanningScreen}
        options={{
          title: 'Planning',
          tabBarIcon: ({ color, size }) => <TabPlanningIcon color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Stats"
        component={StatsScreen}
        options={{
          title: 'Stats',
          tabBarIcon: ({ color, size }) => <TabStatsIcon color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsNavigator}
        options={{
          title: 'Param.',
          tabBarIcon: ({ color, size }) => <TabSettingsIcon color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}

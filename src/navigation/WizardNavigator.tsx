import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ChronoScreen } from '@/screens/wizard/ChronoScreen';
import { DurationScreen } from '@/screens/wizard/DurationScreen';
import { EvaluationScreen } from '@/screens/wizard/EvaluationScreen';
import { FitnessScreen } from '@/screens/wizard/FitnessScreen';
import { GoalScreen } from '@/screens/wizard/GoalScreen';
import { RaceScreen } from '@/screens/wizard/RaceScreen';
import { RecapScreen } from '@/screens/wizard/RecapScreen';
import { RhythmScreen } from '@/screens/wizard/RhythmScreen';
import { SuperProjetScreen } from '@/screens/wizard/SuperProjetScreen';
import type { WizardStackParamList } from './types';

const Stack = createNativeStackNavigator<WizardStackParamList>();

export function WizardNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Recap" component={RecapScreen} />
      <Stack.Screen name="Goal" component={GoalScreen} />
      <Stack.Screen name="Race" component={RaceScreen} />
      <Stack.Screen name="Duration" component={DurationScreen} />
      <Stack.Screen name="Chrono" component={ChronoScreen} />
      <Stack.Screen name="SuperProjet" component={SuperProjetScreen} />
      <Stack.Screen name="Fitness" component={FitnessScreen} />
      <Stack.Screen name="Rhythm" component={RhythmScreen} />
      <Stack.Screen name="Evaluation" component={EvaluationScreen} />
    </Stack.Navigator>
  );
}

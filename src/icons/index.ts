/**
 * A single seam onto the icon set. Screens import icons by role
 * ("BackIcon", "TabHomeIcon") rather than by Lucide's own names, so swapping
 * the underlying icon library only ever means editing this file.
 */
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart2,
  Calendar,
  CalendarCheck,
  CalendarCheck2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Clock,
  Flag,
  Gauge,
  Home,
  Info,
  Pencil,
  Settings,
  Timer,
  TrendingUp,
  User,
  Watch,
} from 'lucide-react-native';

export const BackIcon = ChevronLeft;
export const RowChevronIcon = ChevronRight;
export const EditIcon = Pencil;
export const InfoIcon = Info;
export const FeedbackIcon = ArrowUpRight;
export const StartSessionIcon = ArrowRight;
export const RestDayIcon = Cloud;
export const CheckIcon = CheckCircle2;

export const TabHomeIcon = Home;
export const TabPlanningIcon = Calendar;
export const TabStatsIcon = BarChart2;
export const TabSettingsIcon = Settings;

export const WizardObjectifIcon = Flag;
export const WizardProfileIcon = User;
export const WizardConnectivityIcon = Watch;
export const WizardPlanningIcon = CalendarDays;

export const PhaseEvaluationIcon = CalendarCheck;
export const PhaseDeveloppementIcon = TrendingUp;
export const PhaseSpecifiqueIcon = Gauge;
export const SessionRowIcon = Timer;

export const StatPlansIcon = CalendarCheck2;
export const StatRaceIcon = Award;
export const StatClockIcon = Clock;
export const StatDistanceIcon = ArrowLeftRight;

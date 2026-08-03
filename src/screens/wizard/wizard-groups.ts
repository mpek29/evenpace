import {
  WizardConnectivityIcon,
  WizardObjectifIcon,
  WizardPlanningIcon,
  WizardProfileIcon,
} from '@/icons';

/** The wizard's 4 step-groups, in crumb order. Steps 2–6 sit in group 0, steps 7–9 in group 3. */
export const WIZARD_GROUPS = [
  { icon: WizardObjectifIcon },
  { icon: WizardProfileIcon },
  { icon: WizardConnectivityIcon },
  { icon: WizardPlanningIcon },
] as const;

export const OBJECTIF_GROUP_INDEX = 0;
export const PLANNING_GROUP_INDEX = 3;

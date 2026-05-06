import { ColumnMapping } from "@/lib/domain/types";

export const defaultCatapultMapping: ColumnMapping = {
  athleteName: "Athlete Name",
  athleteExternalId: "Athlete ID",
  positionGroup: "Position",
  activityName: "Activity",
  activityDate: "Date",
  opponent: "Opponent",
  totalDistanceM: "Total Distance",
  distancePerMinM: "Distance Per Min",
  maxVelocityMps: "Max Velocity",
  accelerationsCount: "Accelerations",
  decelerationsCount: "Decelerations",
  explosiveActionsCount: "Explosive Efforts",
  minutesPlayed: "Duration"
};

export const mappingAliases: Partial<Record<keyof ColumnMapping, string[]>> = {
  athleteName: ["Player", "Athlete", "Name"],
  athleteExternalId: ["Player ID", "Athlete External ID"],
  positionGroup: ["Pos", "Position Group"],
  activityName: ["Session", "Game", "Match"],
  activityDate: ["Activity Date", "Session Date"],
  opponent: ["Opposition"],
  totalDistanceM: ["Distance", "Total Distance (m)"],
  distancePerMinM: ["m/min", "Distance Per Minute", "Intensity"],
  maxVelocityMps: ["Max Speed", "Max Velocity (m/s)", "Vmax"],
  accelerationsCount: ["Accels", "Acceleration Count"],
  decelerationsCount: ["Decels", "Deceleration Count"],
  explosiveActionsCount: ["Explosive Actions", "Explosive Efforts Count"],
  minutesPlayed: ["Minutes", "Duration (min)", "Minutes Played"]
};

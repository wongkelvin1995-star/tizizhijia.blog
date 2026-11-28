export interface ActivityInput {
  id: string;
  label: string;
  hoursPerDay: number;
  devices: number;
  gbPerHour: number;
  daysPerMonth: number;
}

export interface EstimatorInput {
  activities: ActivityInput[];
  fixedDownloadGb: number;
  marginPercent: number; // 0 to 30
}

export interface EstimatorResult {
  baseGb: number;
  lowGb: number;
  midGb: number;
  highGb: number;
  breakdown: Array<{ id: string; label: string; monthlyGb: number }>;
  marginPercent: number;
}

export const DEFAULT_ACTIVITIES: ActivityInput[] = [
  { id: 'daily', label: '网页浏览与图文资讯', hoursPerDay: 2, devices: 2, gbPerHour: 0.12, daysPerMonth: 30 },
  { id: 'study', label: '资料检索与云端文档', hoursPerDay: 1.5, devices: 1, gbPerHour: 0.25, daysPerMonth: 22 },
  { id: 'work', label: '视频会议与远程协作', hoursPerDay: 1, devices: 1, gbPerHour: 1.1, daysPerMonth: 20 },
  { id: 'video', label: '1080P 在线视频播放', hoursPerDay: 1, devices: 1, gbPerHour: 2.2, daysPerMonth: 20 },
  { id: 'ai', label: 'AI 工具与代码辅助请求', hoursPerDay: 1, devices: 1, gbPerHour: 0.08, daysPerMonth: 25 },
];

export function clampNonNegative(val: number, max = 10000): number {
  if (!Number.isFinite(val) || val < 0) return 0;
  return Math.min(val, max);
}

export function calculateMonthlyDataEstimate(input: EstimatorInput): EstimatorResult {
  const safeMargin = Math.max(0, Math.min(30, Number.isFinite(input.marginPercent) ? input.marginPercent : 0));
  const safeFixed = clampNonNegative(input.fixedDownloadGb, 5000);

  const breakdown = input.activities.map((act) => {
    const hours = Math.min(24, clampNonNegative(act.hoursPerDay, 24));
    const devices = Math.min(50, Math.floor(clampNonNegative(act.devices, 50)));
    const gbPerHour = clampNonNegative(act.gbPerHour, 50);
    const days = Math.min(31, Math.floor(clampNonNegative(act.daysPerMonth, 31)));
    const monthlyGb = Number((hours * devices * gbPerHour * days).toFixed(2));
    return { id: act.id, label: act.label, monthlyGb };
  });

  const activitySum = breakdown.reduce((acc, item) => acc + item.monthlyGb, 0);
  const baseGb = Number((activitySum + safeFixed).toFixed(1));
  const lowGb = Number((baseGb * 0.85).toFixed(1));
  const midGb = Number((baseGb * (1 + safeMargin / 100)).toFixed(1));
  const highGb = Number((baseGb * (1.25 + safeMargin / 100)).toFixed(1));

  return {
    baseGb,
    lowGb,
    midGb,
    highGb,
    breakdown,
    marginPercent: safeMargin,
  };
}

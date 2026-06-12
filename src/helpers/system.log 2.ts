export type SystemLogEvent = {
  event: string;
  email?: string;
  timestamp: string;
  details: string;
  status?: number;
};

export const logSystemEvent = async (event: SystemLogEvent): Promise<void> => {
  console.log('[SystemLog]', JSON.stringify(event));
};

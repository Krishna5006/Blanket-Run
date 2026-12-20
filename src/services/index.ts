// Service selector - returns mock or AWS service based on configuration

import { mockDataService } from './mockDataService';
import { awsDataService } from './awsDataService';
import type { DataService } from './dataService';

// Check if demo mode is enabled
const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

// Return appropriate service based on demo mode
export const dataService: DataService = isDemoMode ? mockDataService : awsDataService;

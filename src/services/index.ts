// Service selector - returns mock or AWS service based on configuration

import { mockDataService } from './mockDataService';
import type { DataService } from './dataService';

// For now, always use mock service
// When AWS is fully configured, this will check isDemoMode and return appropriate service
export const dataService: DataService = mockDataService;

// Future AWS implementation:
// import { isDemoMode } from '@/config/aws';
// import { awsDataService } from './awsDataService';
// export const dataService: DataService = isDemoMode ? mockDataService : awsDataService;

# AWS Setup Guide for Blanket Run

This guide walks through setting up AWS services for production deployment.

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI installed and configured
- Amplify CLI installed: `npm install -g @aws-amplify/cli`

## 1. Initialize Amplify

```bash
amplify configure
# Follow prompts to configure AWS credentials

amplify init
# Project name: blanketrun
# Environment: dev (or prod)
# Default editor: your choice
# App type: javascript
# Framework: react
# Source directory: src
# Distribution directory: dist
# Build command: npm run build
# Start command: npm run dev
```

## 2. Add Authentication (AWS Cognito)

```bash
amplify add auth

# Choose: Default configuration
# Sign-in method: Email
# Advanced settings: No
```

This creates a Cognito User Pool for user authentication.

## 3. Add API (AWS AppSync with GraphQL)

```bash
amplify add api

# Select: GraphQL
# API name: blanketrunapi
# Authorization: API key (for demo), Cognito User Pools (for production)
# Schema: Use provided schema (see schema.graphql below)
# Edit schema? Yes
```

### GraphQL Schema

Create `amplify/backend/api/blanketrunapi/schema.graphql`:

```graphql
type Donation @model {
  id: ID!
  donorName: String!
  donorEmail: String!
  donorPhone: String!
  pickupAddress: String!
  pickupArea: String!
  items: AWSJSON!
  notes: String
  status: String!
  createdAt: AWSDateTime!
  updatedAt: AWSDateTime!
  latitude: Float
  longitude: Float
}

type ShelterRequest @model {
  id: ID!
  shelterName: String!
  shelterEmail: String!
  shelterPhone: String!
  deliveryAddress: String!
  deliveryArea: String!
  items: AWSJSON!
  notes: String
  status: String!
  createdAt: AWSDateTime!
  updatedAt: AWSDateTime!
  latitude: Float
  longitude: Float
}

type Claim @model {
  id: ID!
  donationId: ID!
  shelterRequestId: ID!
  volunteerId: ID!
  volunteerName: String!
  itemType: String!
  quantity: Int!
  status: String!
  donorName: String!
  donorPhone: String!
  donorEmail: String!
  pickupAddress: String!
  pickupArea: String!
  shelterName: String!
  shelterPhone: String!
  shelterEmail: String!
  deliveryAddress: String!
  deliveryArea: String!
  claimedAt: AWSDateTime!
  pickedUpAt: AWSDateTime
  deliveredAt: AWSDateTime
  cancelledAt: AWSDateTime
  estimatedDistance: Float
  estimatedDuration: Int
}

type ActivityLog @model {
  id: ID!
  type: String!
  actorId: String!
  actorName: String!
  timestamp: AWSDateTime!
  details: AWSJSON!
  description: String!
}

type Volunteer @model {
  id: ID!
  name: String!
  email: String!
  phone: String!
}
```

## 4. Deploy Backend

```bash
amplify push

# Review changes
# Confirm: Yes
# Generate code: Yes (TypeScript)
```

This will:
- Create DynamoDB tables for each model
- Set up AppSync API with resolvers
- Create Lambda functions if needed
- Generate API client code

## 5. Configure Environment Variables

After `amplify push`, get your configuration:

```bash
amplify status
```

Update `.env` with actual values:

```env
VITE_AWS_REGION=us-east-1
VITE_AWS_USER_POOL_ID=<from amplify outputs>
VITE_AWS_USER_POOL_WEB_CLIENT_ID=<from amplify outputs>
VITE_AWS_APPSYNC_ENDPOINT=<from amplify outputs>
VITE_AWS_APPSYNC_API_KEY=<from amplify outputs>
VITE_DEMO_MODE=false
```

## 6. Set Up Hosting

```bash
amplify add hosting

# Select: Hosting with Amplify Console
# Type: Manual deployment or Continuous deployment
```

For continuous deployment:
1. Connect your Git repository
2. Amplify will auto-deploy on push to main branch

For manual deployment:
```bash
amplify publish
```

## 7. Implement AWS Data Service

Replace mock service with AWS implementation in `src/services/awsDataService.ts`:

```typescript
import { generateClient } from 'aws-amplify/api';
import { Amplify } from 'aws-amplify';
import awsConfig from '../aws-exports';

Amplify.configure(awsConfig);
const client = generateClient();

// Implement DataService interface using AppSync mutations/queries
// See awsDataService.ts for implementation details
```

Update `src/services/index.ts`:

```typescript
import { isDemoMode } from '@/config/aws';
import { mockDataService } from './mockDataService';
import { awsDataService } from './awsDataService';

export const dataService = isDemoMode ? mockDataService : awsDataService;
```

## 8. Set Up Lambda Functions (Optional)

For custom business logic:

```bash
amplify add function

# Function name: claimProcessor
# Template: Hello World
# Advanced settings: Configure as needed
```

Add custom logic in `amplify/backend/function/claimProcessor/src/index.js`

## 9. Configure API Permissions

Update `amplify/backend/api/blanketrunapi/schema.graphql` with appropriate auth rules:

```graphql
type Donation @model @auth(rules: [
  { allow: public, operations: [read] },
  { allow: owner, operations: [create, update, delete] }
]) {
  # ... fields
}
```

## 10. Test Production Setup

```bash
# Local testing with AWS backend
npm run dev

# Build and test production build
npm run build
npm run preview
```

## DynamoDB Table Design

### Donations Table
- **Primary Key**: id (String)
- **Attributes**: All donation fields
- **GSI**: status-index for filtering

### ShelterRequests Table
- **Primary Key**: id (String)
- **Attributes**: All shelter request fields
- **GSI**: status-index for filtering

### Claims Table
- **Primary Key**: id (String)
- **GSI1**: volunteerId-index for volunteer queries
- **GSI2**: donationId-index for donation queries
- **Attributes**: All claim fields

### ActivityLog Table
- **Primary Key**: id (String)
- **Sort Key**: timestamp (String)
- **Attributes**: type, actorId, actorName, details, description

## Security Considerations

1. **API Keys**: Use for demo/development only
2. **Cognito**: Enable for production with proper user management
3. **IAM Roles**: Follow least-privilege principle
4. **Data Privacy**: 
   - Encrypt data at rest (DynamoDB default)
   - Use HTTPS only (AppSync default)
   - Hide sensitive data in public queries

## Cost Optimization

- Use on-demand pricing for DynamoDB during development
- Switch to provisioned capacity for predictable production loads
- Set up CloudWatch alarms for unexpected usage
- Use AppSync caching for frequently accessed data

## Monitoring

```bash
# View logs
amplify console api
amplify console auth

# CloudWatch metrics
aws cloudwatch get-metric-statistics \
  --namespace AWS/AppSync \
  --metric-name 4XXError \
  --dimensions Name=GraphQLAPIId,Value=<your-api-id> \
  --start-time 2024-01-01T00:00:00Z \
  --end-time 2024-01-02T00:00:00Z \
  --period 3600 \
  --statistics Sum
```

## Troubleshooting

### "Unauthorized" errors
- Check API key hasn't expired
- Verify Cognito tokens are valid
- Review auth rules in schema

### DynamoDB throttling
- Check capacity units
- Consider batch operations
- Implement exponential backoff

### AppSync errors
- Check CloudWatch logs
- Verify resolver mappings
- Test queries in AppSync console

## Next Steps

1. Implement AWS data service (`src/services/awsDataService.ts`)
2. Add proper error handling and retry logic
3. Set up monitoring and alerting
4. Implement backup strategy
5. Configure multi-environment setup (dev, staging, prod)

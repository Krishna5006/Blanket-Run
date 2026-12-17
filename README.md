# Blanket Run

Coordinate donations of winter clothing from individual donors' homes to shelters. Volunteers claim specific quantities from donors and deliver them to shelters.

## Features

- **Donations**: Donors can list winter clothing available for pickup at their location
- **Shelter Requests**: Shelters can request specific items and quantities
- **Claim a Run**: Volunteers can claim donations and deliver to shelters
- **Delivery Tracking**: Track pickup confirmation and delivery completion
- **Activity Log**: Complete audit trail of all actions

## Tech Stack

- **Frontend**: React with TypeScript, Vite
- **Styling**: Tailwind CSS (game-style design)
- **Backend**: AWS AppSync + Lambda
- **Database**: Amazon DynamoDB
- **Hosting**: AWS Amplify
- **Auth**: AWS Cognito (demo mode available)

## Project Structure

```
blanket-run/
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/            # Screen components
│   ├── services/         # API and data access layer
│   ├── types/            # TypeScript definitions
│   ├── utils/            # Helper functions
│   ├── config/           # AWS configuration
│   └── styles/           # Global styles
├── amplify/              # AWS Amplify configuration
├── lambda/               # Lambda function code
└── docs/                 # Additional documentation
```

## Local Setup

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate credentials
- AWS Account with permissions for Amplify, DynamoDB, AppSync, Lambda, Cognito

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd WinterHack_WeMakeDev
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Run in demo mode (uses local mock data):
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## AWS Setup and Deployment

### 1. Initialize AWS Amplify

```bash
npm install -g @aws-amplify/cli
amplify configure
amplify init
```

### 2. Add Authentication (Cognito)

```bash
amplify add auth
# Select: Default configuration
# Sign-in method: Email
```

### 3. Add API (AppSync)

```bash
amplify add api
# Select: GraphQL
# Authorization: API key (for demo), Cognito User Pools (for production)
```

### 4. Create DynamoDB Tables

The following tables will be created automatically via Amplify:

- **Donations**: Stores donation listings
- **ShelterRequests**: Stores shelter requests
- **Claims**: Stores volunteer claims and runs
- **ActivityLog**: Stores activity events

Table configurations are in `amplify/backend/api/blanketrun/schema.graphql`

### 5. Deploy Lambda Functions

```bash
# Lambda functions are deployed with Amplify
amplify push
```

### 6. Deploy Frontend to Amplify Hosting

```bash
amplify add hosting
# Select: Hosting with Amplify Console
amplify publish
```

### Environment Variables

Create `.env` file with:

```
VITE_AWS_REGION=us-east-1
VITE_AWS_USER_POOL_ID=<your-user-pool-id>
VITE_AWS_USER_POOL_WEB_CLIENT_ID=<your-client-id>
VITE_AWS_APPSYNC_ENDPOINT=<your-appsync-endpoint>
VITE_AWS_APPSYNC_API_KEY=<your-api-key>
VITE_DEMO_MODE=true  # Set to false for production
```

Values are populated after running `amplify push`

## Demo Steps

The app includes fictional sample data for demonstration.

### Complete Workflow

1. **View Donations** (Home screen)
   - See available donations from various donors
   - Check item quantities (jackets, blankets, etc.)
   - Note: Contact details hidden until claimed

2. **Add a Donation**
   - Click "Add Donation" button
   - Fill in donor name, contact, location
   - Enter quantities for item types
   - Submit and see it appear in listings

3. **View Shelter Requests**
   - Navigate to "Shelter Requests"
   - See which shelters need items
   - Check requested vs delivered quantities

4. **Add a Shelter Request**
   - Click "Add Request" button
   - Fill in shelter details and needs
   - Submit and see it in the list

5. **Claim a Run** (as volunteer)
   - Navigate to "Claim a Run"
   - Select a donation and item type
   - Choose quantity to claim
   - Select destination shelter
   - Submit claim
   - See pickup and delivery details with contact info

6. **Confirm Pickup**
   - In "Delivery Status" screen
   - Find your active claim
   - Click "Confirm Pickup"
   - Status changes to "Picked up"

7. **Mark Delivered**
   - In same claim card
   - Click "Mark Delivered"
   - Confirm the action
   - Status changes to "Delivered"
   - Shelter's remaining quantity updates

8. **View Activity Log**
   - Navigate to "Activity Log"
   - See complete history of all actions
   - Timestamps and responsible parties shown

### Demo Accounts

Demo mode uses preset volunteer identities:
- Alex Chen (Volunteer)
- Maria Rodriguez (Volunteer)
- James Wilson (Volunteer)

## Known Limitations

### Not Implemented in This Version

- **Maps and Location**: No interactive maps or live location sharing
- **Route Optimization**: No automatic route planning
- **QR Code Scanning**: Pickup confirmation uses button click only
- **Voice Control**: No voice interface
- **AI Agent**: No conversational assistant
- **Real Authentication**: Demo mode uses simple selection; production needs Cognito integration
- **Push Notifications**: No real-time alerts
- **Photo Upload**: No photo verification of items

### Data Model Ready For

- Adding geolocation fields (lat/lng stored but not used)
- Multiple confirmation methods (QR, voice, agent)
- Route optimization (claim data includes all needed fields)
- Multi-step delivery workflows

## Development

### Run Development Server

```bash
npm run dev
```

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Code Structure

### Modular Design

- **UI Components** (`src/components/`): Reusable, design-agnostic components
- **Pages** (`src/pages/`): Screen-level components matching design specs
- **Services** (`src/services/`): Data access layer, isolated from UI
- **Business Logic** (`src/services/logic/`): Validation, state transitions
- **AWS Config** (`src/config/aws.ts`): Centralized AWS configuration

### Key Files

- `src/services/dataService.ts`: Abstract data interface
- `src/services/mockDataService.ts`: In-memory demo implementation
- `src/services/awsDataService.ts`: DynamoDB implementation
- `src/services/logic/claimLogic.ts`: Claim validation and consistency
- `src/services/logic/quantityLogic.ts`: Quantity tracking and updates

## Security Notes

- **No Hard-coded Credentials**: All AWS config from environment variables
- **Contact Privacy**: Full contact details only shown for assigned claims
- **Demo Data Clearly Labeled**: Sample data marked as fictional
- **Input Validation**: All forms validate before submission
- **Quantity Consistency**: Prevents over-claiming and duplicate deliveries

## Support

For issues or questions, please open an issue in the repository.

## License

MIT

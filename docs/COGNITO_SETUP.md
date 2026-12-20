# AWS Cognito Setup Guide

## Step 1: Create Cognito User Pool

1. Go to: https://console.aws.amazon.com/cognito/
2. Click **"Create user pool"**

### Configure sign-in experience:
- **Provider types**: 
  - ✅ Cognito user pool
- **Cognito user pool sign-in options**:
  - ✅ Email
  - ✅ Phone number (optional)
- Click **Next**

### Configure security requirements:
- **Password policy**: Choose "Cognito defaults" or customize
- **Multi-factor authentication**: 
  - Select **"No MFA"** (simpler for hackathon)
  - Or **"Optional MFA"** if you want extra security
- **User account recovery**: 
  - ✅ Enable self-service account recovery
  - Recovery method: Email only
- Click **Next**

### Configure sign-up experience:
- **Self-service sign-up**: ✅ Enable
- **Attribute verification**: 
  - ✅ Allow Cognito to automatically send messages to verify
  - Attributes: Email
- **Required attributes**:
  - ✅ name
  - ✅ email
  - ✅ phone_number (optional)
- Click **Next**

### Configure message delivery:
- **Email provider**: 
  - Select **"Send email with Cognito"** (easiest - 50 emails/day free)
  - Or **"Send email with Amazon SES"** (for production - requires setup)
- **FROM email address**: Leave default or customize
- Click **Next**

### Integrate your app:
- **User pool name**: `blanket-run-users`
- **Hosted authentication pages**: 
  - ✅ Use the Cognito Hosted UI (optional)
- **Domain**: 
  - Choose **Cognito domain**
  - Domain prefix: `blanket-run-{random-string}` (must be unique)
- **Initial app client**:
  - App client name: `blanket-run-web`
  - Client secret: **Don't generate a client secret** (for public web apps)
  - **Authentication flows**:
    - ✅ ALLOW_USER_SRP_AUTH
    - ✅ ALLOW_REFRESH_TOKEN_AUTH
  - **Callback URLs**: 
    - `http://localhost:5173`
    - `https://blanket-run-agz3xc.amplify.app`
  - **Sign-out URLs**:
    - `http://localhost:5173`
    - `https://blanket-run-agz3xc.amplify.app`
  - **Allowed OAuth Flows**:
    - ✅ Authorization code grant
  - **Allowed OAuth Scopes**:
    - ✅ email
    - ✅ openid
    - ✅ profile

- Click **Next**

### Review and create:
- Review all settings
- Click **"Create user pool"**

---

## Step 2: Get Your Cognito Configuration

After creation, you'll see your user pool. Click on it and note:

1. **User pool ID**: 
   - Found at top of page: `ap-south-1_xxxxxxxxx`
   
2. **App client ID**:
   - Go to "App integration" tab
   - Scroll to "App clients and analytics"
   - Click your app client name
   - Copy the **Client ID**: `xxxxxxxxxxxxxxxxxxxxxxxxxx`

3. **Cognito Domain** (if using Hosted UI):
   - Go to "App integration" tab
   - Under "Domain", copy your domain: `blanket-run-xxx.auth.ap-south-1.amazoncognito.com`

---

## Step 3: Update Environment Variables

### Local Development (.env):

```env
# AWS Configuration
VITE_AWS_REGION=ap-south-1
VITE_AWS_ACCESS_KEY_ID=your-access-key-here
VITE_AWS_SECRET_ACCESS_KEY=your-secret-key-here

# Cognito Authentication
VITE_AWS_USER_POOL_ID=ap-south-1_xxxxxxxxx
VITE_AWS_USER_POOL_WEB_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_AWS_COGNITO_DOMAIN=blanket-run-xxx.auth.ap-south-1.amazoncognito.com

# Demo Mode
VITE_DEMO_MODE=false
```

### Amplify Environment Variables:

Add these in AWS Amplify Console → Environment variables:
- `VITE_AWS_USER_POOL_ID` = `ap-south-1_xxxxxxxxx`
- `VITE_AWS_USER_POOL_WEB_CLIENT_ID` = `xxxxxxxxxxxxxxxxxxxxxxxxxx`
- `VITE_AWS_COGNITO_DOMAIN` = `blanket-run-xxx.auth.ap-south-1.amazoncognito.com`

---

## Step 4: Test Authentication

1. Restart your dev server:
   ```bash
   npm run dev
   ```

2. Open: http://localhost:5173
3. You should see the login page
4. Click **"Create Account"**
5. Enter:
   - Name: Your name
   - Email: Your email
   - Phone: Your phone (optional)
   - Password: Min 8 characters
6. Check your email for verification code
7. Enter code to verify
8. Login with your credentials

---

## Troubleshooting

### "User pool doesn't exist"
- Check `VITE_AWS_USER_POOL_ID` matches the ID in Cognito console
- Ensure region is `ap-south-1`

### "Invalid client id"
- Check `VITE_AWS_USER_POOL_WEB_CLIENT_ID` matches the app client ID
- Ensure client secret is NOT generated (public client)

### Email not sending
- Check "Message delivery" settings in Cognito
- With Cognito email, you get 50 emails/day free
- For more, set up Amazon SES

### Redirect not working
- Check callback URLs include both localhost and Amplify domain
- URLs must match exactly (no trailing slash)

---

## Users in DynamoDB

After authentication, the app will:
1. Store user info in `BlanketRun-Users` table (auto-created)
2. Associate donations/claims with authenticated user
3. Show user-specific data

---

## Cost

**Cognito Pricing (Free Tier):**
- 50,000 monthly active users (MAUs): **Free**
- After that: $0.0055 per MAU

**Expected for hackathon:** $0 (well within free tier)

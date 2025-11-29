# DailyDopamine - Track Your Work. Earn Rewards. Build Habits.

DailyDopamine is a gamification-focused web application designed to help users track their daily work and activities while maintaining motivation through a dopamine-driven reward system. Inspired by social media engagement patterns and habit-tracking apps, DailyDopamine combines streaks, badges, points, and progress visualization to create an addictive yet productive experience.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Core Concepts](#core-concepts)
- [API Documentation](#api-documentation)
- [Frontend Components](#frontend-components)
- [Database Schema](#database-schema)
- [Usage Guide](#usage-guide)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)

## Features

### Activity Tracking
Track your daily work and activities with ease. Each activity can be categorized, described, and assigned custom points. The system automatically updates your stats and streaks when you log activities.

**Key Capabilities:**
- Create activities with title, description, and category
- Assign custom points to each activity (default: 10 points)
- View activity history with timestamps
- Delete activities if needed
- Filter activities by category

### Streak System (Snapchat-Style)
Maintain daily streaks for different activity categories. Streaks encourage consistent daily engagement and create a sense of achievement. Missing a day resets your current streak but preserves your longest streak record.

**How Streaks Work:**
- Each category maintains its own streak counter
- Logging an activity increments the streak for that category
- Streaks are calculated based on consecutive days
- Current streak shows your active momentum
- Longest streak shows your personal best
- Visual flame icon indicates active streaks

### Gamification System
Earn points and badges as you complete activities. The gamification system is designed to trigger dopamine release through achievement and progress visualization.

**Points System:**
- Earn points for every activity completed
- Customizable points per activity (1-100 range)
- Total points accumulate on your profile
- Points contribute to badge unlock conditions

**Badge System:**
- Predefined badges for various achievements
- Badges unlock when specific conditions are met
- Visual badge showcase on your profile
- Badge earned date tracking
- Badges serve as long-term achievement goals

### Progress Visualization
Comprehensive analytics and charts help you visualize your productivity and growth over time.

**Visualization Types:**
- **Bar Charts**: Points earned by category, activity count by category
- **Pie Charts**: Activity distribution across categories
- **Daily Progress**: Track points earned each day
- **Summary Statistics**: Total activities, total points, number of categories

### Reminders and Scheduling
Never miss a day with intelligent reminders and scheduling features.

**Reminder Features:**
- Schedule reminders for specific times
- Set repeat patterns (daily, weekly, custom)
- Enable/disable reminders as needed
- Manage multiple reminders
- Reminder notifications (coming soon)

### User Authentication
Secure authentication powered by Manus OAuth ensures your data is protected and accessible only to you.

**Auth Features:**
- OAuth-based login
- Session management
- User profile with stats
- Role-based access (user/admin)
- Automatic session persistence

## Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js 4
- **API**: tRPC 11 (type-safe RPC)
- **Database**: MySQL with Drizzle ORM
- **Authentication**: Manus OAuth
- **Testing**: Vitest

### Frontend
- **Framework**: React 19
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Data Fetching**: tRPC React hooks
- **Charts**: Recharts
- **Routing**: Wouter
- **Notifications**: Sonner

### Infrastructure
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Database Migration**: Drizzle Kit
- **Type Checking**: TypeScript

## Project Structure

```
DailyDopamine/
├── client/                          # Frontend React application
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── ActivityForm.tsx     # Form to add new activities
│   │   │   ├── ActivityFeed.tsx     # Display list of activities
│   │   │   ├── GamificationStats.tsx # Badge showcase
│   │   │   └── ProgressChart.tsx    # Analytics and charts
│   │   ├── pages/                   # Page-level components
│   │   │   ├── Home.tsx             # Landing page
│   │   │   ├── Dashboard.tsx        # Main dashboard
│   │   │   └── NotFound.tsx         # 404 page
│   │   ├── contexts/                # React contexts
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── lib/                     # Utilities and helpers
│   │   │   └── trpc.ts              # tRPC client setup
│   │   ├── types/                   # TypeScript type definitions
│   │   ├── App.tsx                  # Main app component
│   │   ├── main.tsx                 # Entry point
│   │   └── index.css                # Global styles
│   └── index.html                   # HTML template
├── server/                          # Backend Node.js application
│   ├── db.ts                        # Database query helpers
│   ├── routers.ts                   # tRPC procedure definitions
│   ├── _core/                       # Core framework files
│   │   ├── index.ts                 # Server entry point
│   │   ├── context.ts               # tRPC context
│   │   ├── trpc.ts                  # tRPC setup
│   │   ├── cookies.ts               # Session management
│   │   ├── env.ts                   # Environment variables
│   │   └── ...
│   └── auth.logout.test.ts          # Example test
├── drizzle/                         # Database schema and migrations
│   ├── schema.ts                    # Table definitions
│   └── migrations/                  # Migration files
├── shared/                          # Shared types and constants
├── storage/                         # S3 file storage helpers
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite configuration
├── drizzle.config.ts                # Drizzle configuration
└── README.md                        # This file
```

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- MySQL database
- Manus OAuth credentials (provided by platform)

### Installation

1. **Install Dependencies**
   ```bash
   pnpm install
   ```

2. **Set Up Database**
   ```bash
   pnpm db:push
   ```
   This command generates and applies database migrations based on your schema.

3. **Start Development Server**
   ```bash
   pnpm dev
   ```
   The application will be available at `http://localhost:3000`

4. **Run Type Checking**
   ```bash
   pnpm check
   ```

5. **Run Tests**
   ```bash
   pnpm test
   ```

6. **Build for Production**
   ```bash
   pnpm build
   ```

7. **Start Production Server**
   ```bash
   pnpm start
   ```

### Environment Variables

The following environment variables are automatically injected by the Manus platform:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | MySQL connection string |
| `JWT_SECRET` | Session cookie signing secret |
| `VITE_APP_ID` | Manus OAuth application ID |
| `OAUTH_SERVER_URL` | Manus OAuth backend URL |
| `VITE_OAUTH_PORTAL_URL` | Manus login portal URL |
| `OWNER_OPEN_ID` | Owner's OpenID |
| `OWNER_NAME` | Owner's name |
| `BUILT_IN_FORGE_API_URL` | Manus API base URL |
| `BUILT_IN_FORGE_API_KEY` | Manus API key (server-side) |
| `VITE_FRONTEND_FORGE_API_KEY` | Manus API key (frontend) |

## Core Concepts

### Activities
An **activity** is a unit of work or accomplishment that a user logs. Each activity has:
- **Title**: Name of the activity (required)
- **Description**: Additional details (optional)
- **Category**: Type of activity (Work, Exercise, Learning, etc.)
- **Points**: Reward value (1-100, default 10)
- **Completed At**: When the activity was completed

### Streaks
A **streak** is a counter that tracks consecutive days of activity in a specific category. Streaks are the core gamification mechanic that encourages daily engagement.

**Streak Mechanics:**
- Logging an activity on day N increments the streak if you logged an activity on day N-1
- If you miss a day, the current streak resets to 0, but longest streak is preserved
- Each category has independent streaks
- Streaks are recalculated daily based on activity timestamps

### Badges
**Badges** are achievements unlocked by meeting specific conditions. They serve as long-term goals and provide visual recognition of accomplishments.

**Badge Types:**
- Streak-based badges (e.g., "7-day streak")
- Points-based badges (e.g., "100 points earned")
- Activity-based badges (e.g., "10 activities completed")
- Category-based badges (e.g., "All categories completed")

### Points
**Points** are the primary currency in DailyDopamine. They accumulate as users complete activities and serve as a quantifiable measure of productivity.

**Point Distribution:**
- Default: 10 points per activity
- Customizable: Users can assign 1-100 points per activity
- Cumulative: Total points never decrease
- Visible: Displayed prominently on dashboard

## API Documentation

### tRPC Procedures

All API endpoints are defined as tRPC procedures. The client automatically generates type-safe hooks.

#### Activities Router

**Create Activity**
```typescript
trpc.activities.create.useMutation({
  title: string,
  description?: string,
  category: string,
  pointsEarned?: number,
  completedAt: Date
})
```

**List Activities**
```typescript
trpc.activities.list.useQuery({
  category?: string,
  limit?: number,
  offset?: number
})
```

**Delete Activity**
```typescript
trpc.activities.delete.useMutation({
  id: number
})
```

#### Streaks Router

**List User Streaks**
```typescript
trpc.streaks.list.useQuery()
```

**Get Streak by Category**
```typescript
trpc.streaks.getByCategory.useQuery({
  category: string
})
```

#### Badges Router

**List User Badges**
```typescript
trpc.badges.list.useQuery()
```

**Get Available Badges**
```typescript
trpc.badges.available.useQuery()
```

#### Stats Router

**Get User Stats**
```typescript
trpc.stats.get.useQuery()
// Returns: { user, streaks, badges, activityCount }
```

#### Reminders Router

**Create Reminder**
```typescript
trpc.reminders.create.useMutation({
  title: string,
  description?: string,
  scheduledTime: Date,
  repeatPattern?: string
})
```

**List Reminders**
```typescript
trpc.reminders.list.useQuery()
```

**Update Reminder**
```typescript
trpc.reminders.update.useMutation({
  id: number,
  title?: string,
  description?: string,
  scheduledTime?: Date,
  isActive?: boolean,
  repeatPattern?: string
})
```

**Delete Reminder**
```typescript
trpc.reminders.delete.useMutation({
  id: number
})
```

## Frontend Components

### Dashboard.tsx
The main application interface displaying user stats, activity feed, streaks, badges, and progress charts. Features tabbed navigation for easy access to different sections.

**Key Features:**
- Quick stats cards (points, streaks, badges)
- Tabbed interface (Activities, Streaks, Badges, Progress)
- Activity creation and listing
- Streak visualization
- Progress charts

### ActivityForm.tsx
A form component for creating new activities with validation and real-time feedback.

**Inputs:**
- Activity title (required)
- Description (optional)
- Category dropdown
- Points input (1-100)

### ActivityFeed.tsx
Displays a list of user activities with metadata and delete functionality.

**Information Shown:**
- Activity title and description
- Category badge
- Points earned
- Completion date
- Delete button

### GamificationStats.tsx
Showcases earned badges with visual cards and achievement dates.

**Display:**
- Badge icon/emoji
- Badge name and description
- Date earned
- Grid layout for multiple badges

### ProgressChart.tsx
Comprehensive analytics dashboard with multiple chart types for progress visualization.

**Charts:**
- Points by category (bar chart)
- Activity distribution (pie chart)
- Daily progress (bar chart)
- Summary statistics

## Database Schema

### users
Stores user account information and aggregated stats.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| openId | VARCHAR | OAuth identifier (unique) |
| name | TEXT | User's display name |
| email | VARCHAR | User's email |
| loginMethod | VARCHAR | OAuth provider |
| role | ENUM | user or admin |
| totalPoints | INT | Accumulated points |
| currentStreak | INT | Active streak count |
| longestStreak | INT | Personal best streak |
| lastActivityDate | TIMESTAMP | Last activity date |
| createdAt | TIMESTAMP | Account creation date |
| updatedAt | TIMESTAMP | Last update date |
| lastSignedIn | TIMESTAMP | Last login date |

### activities
Individual activity records logged by users.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| userId | INT | Foreign key to users |
| title | VARCHAR | Activity name |
| description | TEXT | Activity details |
| category | VARCHAR | Activity category |
| pointsEarned | INT | Points awarded |
| completedAt | TIMESTAMP | When activity was done |
| createdAt | TIMESTAMP | Record creation date |
| updatedAt | TIMESTAMP | Last update date |

### streaks
Streak tracking per user per category.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| userId | INT | Foreign key to users |
| category | VARCHAR | Activity category |
| currentCount | INT | Current streak days |
| longestCount | INT | Longest streak days |
| lastActivityDate | TIMESTAMP | Last activity date |
| startDate | TIMESTAMP | Streak start date |
| createdAt | TIMESTAMP | Record creation date |
| updatedAt | TIMESTAMP | Last update date |

### badgeDefinitions
Predefined badge templates.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| name | VARCHAR | Badge name |
| description | TEXT | Badge description |
| icon | VARCHAR | Badge emoji/icon |
| requirement | VARCHAR | Unlock condition |
| requirementValue | INT | Condition threshold |
| createdAt | TIMESTAMP | Creation date |

### userBadges
User badge achievements.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| userId | INT | Foreign key to users |
| badgeId | INT | Foreign key to badgeDefinitions |
| earnedAt | TIMESTAMP | Achievement date |
| createdAt | TIMESTAMP | Record creation date |

### reminders
Scheduled reminders for users.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| userId | INT | Foreign key to users |
| title | VARCHAR | Reminder title |
| description | TEXT | Reminder details |
| scheduledTime | TIMESTAMP | When reminder should trigger |
| isActive | BOOLEAN | Whether reminder is enabled |
| repeatPattern | VARCHAR | Repeat schedule (daily, weekly, etc.) |
| createdAt | TIMESTAMP | Creation date |
| updatedAt | TIMESTAMP | Last update date |

## Usage Guide

### For New Users

1. **Sign Up**: Click "Get Started Free" on the landing page and authenticate with Manus OAuth
2. **Explore Dashboard**: Familiarize yourself with the dashboard layout and stats cards
3. **Add First Activity**: Click "Add Activity" and log your first accomplishment
4. **Watch Stats Update**: See your points increase and streaks start
5. **Check Progress**: View charts and analytics in the Progress tab

### For Regular Users

1. **Daily Check-in**: Log activities daily to maintain streaks
2. **Vary Categories**: Spread activities across different categories to build diverse streaks
3. **Monitor Progress**: Check the Progress tab regularly to visualize growth
4. **Earn Badges**: Work towards specific badges as long-term goals
5. **Set Reminders**: Use reminders to ensure you don't miss daily check-ins

### Best Practices

- **Be Consistent**: Log activities daily to maintain streaks
- **Be Specific**: Use descriptive titles and descriptions for better tracking
- **Categorize Well**: Choose appropriate categories to track different life areas
- **Review Regularly**: Check your progress charts to stay motivated
- **Set Goals**: Aim for specific badge achievements or point milestones

## Future Enhancements

### Planned Features

1. **Notification System**
   - Push notifications for reminders
   - Achievement notifications
   - Streak milestone alerts

2. **Social Features**
   - Share achievements with friends
   - Leaderboards and competitions
   - Team challenges
   - Activity sharing on social media

3. **Advanced Analytics**
   - Weekly/monthly reports
   - Productivity trends
   - Predictive analytics
   - Custom date range filtering

4. **Mobile App**
   - Native iOS and Android apps
   - Offline activity logging
   - Push notifications
   - Home screen widgets

5. **Integrations**
   - Calendar integration
   - Slack notifications
   - Google Tasks sync
   - Apple Health integration

6. **Customization**
   - Custom categories
   - Theme customization
   - Notification preferences
   - Privacy settings

7. **Advanced Gamification**
   - Achievements system
   - Levels and progression
   - Seasonal challenges
   - Daily quests

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch from `main`
2. Make your changes with clear commit messages
3. Ensure TypeScript compilation passes: `pnpm check`
4. Run tests: `pnpm test`
5. Submit a pull request with description

### Development Workflow

1. **Add Feature to todo.md**: List the feature before implementing
2. **Create Database Changes**: Update `drizzle/schema.ts` if needed
3. **Run Migrations**: `pnpm db:push`
4. **Add Database Helpers**: Implement query functions in `server/db.ts`
5. **Create tRPC Procedures**: Add API endpoints in `server/routers.ts`
6. **Build Frontend**: Create React components in `client/src/`
7. **Write Tests**: Add vitest tests in `server/*.test.ts`
8. **Mark Complete**: Update todo.md with checkmarks
9. **Create Checkpoint**: Save progress with `webdev_save_checkpoint`

## Support and Contact

For issues, feature requests, or questions:
- Check existing issues in the repository
- Create a new issue with detailed description
- Include steps to reproduce for bugs
- Provide screenshots for UI issues

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Acknowledgments

- Inspired by Snapchat streaks and habit-tracking apps
- Built with modern web technologies and best practices
- Designed to encourage positive habit formation through gamification

---

**Last Updated**: November 2025  
**Version**: 1.0.0  
**Status**: Active Development

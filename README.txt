Teamactionflow

A full-stack, AI-powered team communication and task automation platform. 

The core innovation of Teamactionflow is its ability to automatically detect intent from natural language messages in chat (e.g., "I'll handle the report by Friday" or "Can someone review the design by tomorrow?"). The AI extracts the task, assignee, deadline, and priority, and creates a structured task card without any manual input.

--------------------------------------------------------------------------------
TECH STACK
--------------------------------------------------------------------------------
- Frontend:        Next.js 14 (App Router) + Tailwind CSS + Framer Motion
- Hosting:         Firebase Hosting 
- Database:        Cloud Firestore 
- Auth:            Firebase Authentication (Google OAuth)
- AI Engine:       Gemini API via Google AI Studio 
- Model:           gemini-1.5-flash 
- Backend Logic:   Firebase Cloud Functions 
- Notifications:   Firebase Cloud Messaging (FCM) 
- Real-time sync:  Firestore Snapshot listeners

--------------------------------------------------------------------------------
AI FEATURES (GEMINI POWERED)
--------------------------------------------------------------------------------
1. Intent Detection Engine
   Analyzes every chat message in real time. Classifies it as commitment, request, question, blocker, or general. Acts only on commitments and requests.

2. Smart Task Extraction
   Extracts key details from detected messages:
   - task_title: what needs to be done
   - assignee: who will do it (self-assignment or mention)
   - deadline: resolves relative dates (e.g., "Friday", "tomorrow") to exact timestamps
   - priority: inferred from urgency language ("ASAP", "critical")
   - project_tag: auto-tagged based on channel context

3. Workload Balancer AI
   Checks assignee's current task load before assigning. Flags if overloaded and suggests reassignment if needed.

4. Daily Standup Generator
   Auto-generates a standup summary per user at 9 AM daily (tasks completed yesterday, due today, blockers) and posts in the team channel.

5. Meeting Transcript Processor
   Extracts action items, owners, and deadlines from pasted or uploaded meeting transcripts to bulk-create tasks.

6. Smart Search
   Supports natural language search across all messages and tasks.

7. Sentiment & Blocker Detection
   Detects stress signals or blockers ("I'm stuck on...", "I can't proceed until...") and alerts the team lead.

--------------------------------------------------------------------------------
CORE SCREENS & UI
--------------------------------------------------------------------------------
1. Chat Interface
   Slack-like channel view. AI-detected tasks appear as highlighted inline cards with confirm/edit/dismiss actions.

2. Task Board
   Kanban view (To Do / In Progress / Done) auto-populated from chat. Drag-and-drop supported.

3. Team Dashboard
   Real-time visibility of who is working on what. Includes workload meter per person and project health indicators.

4. My Focus View
   Personalized daily task list, AI-prioritized, with time estimates.

5. Standup Feed
   Auto-generated daily summaries per channel.

6. Meeting Importer
   Paste transcript to get structured tasks in one click.

--------------------------------------------------------------------------------
NOTIFICATION SYSTEM
--------------------------------------------------------------------------------
- Notify assignee when a task is auto-created from their message.
- Remind 24 hours before deadline.
- Alert manager when a team member is overloaded.
- Notify when a blocker is detected in chat.

--------------------------------------------------------------------------------
DESIGN LANGUAGE
--------------------------------------------------------------------------------
- Style: Clean, modern, dark-mode first with a light toggle
- Colors: Deep navy #0F172A, electric blue #3B82F6, soft white #F8FAFC, accent green #10B981
- Font: Inter for UI, JetBrains Mono for task IDs and code snippets
- Motion: Subtle micro-animations on task creation (card slides in), confirmation banners fade in/out
- Accessibility: WCAG 2.1 AA compliant, keyboard navigable

--------------------------------------------------------------------------------
VALIDATION & EDGE CASES
--------------------------------------------------------------------------------
- Ambiguous messages: AI asks a clarifying follow-up in chat.
- Multiple tasks in one message: Extract all of them.
- Edited messages: Re-run AI analysis, update or retract the auto-created task.
- Time zones: Always resolve relative dates in the user's local timezone.
- False positives: One-click dismiss so users train the model over time.

--------------------------------------------------------------------------------
DELIVERABLES
--------------------------------------------------------------------------------
1. Fully functional web app deployable to Firebase Hosting
2. Firestore schema for users, channels, messages, and tasks
3. Cloud Functions for AI processing pipeline (message -> Gemini -> task creation)
4. Admin panel for workspace owners to configure AI sensitivity settings
5. API documentation for future mobile app integration

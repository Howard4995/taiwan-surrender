# Planning Guide

A secure platform for submitting and managing defection reports related to Taiwan, providing a confidential and structured way to document and track sensitive information.

**Experience Qualities**: 
1. **Trustworthy** - Interface must feel secure and professional to inspire confidence in users submitting sensitive information
2. **Discreet** - Clean, minimalist design that doesn't draw unnecessary attention and respects the gravity of the subject matter
3. **Accessible** - Clear navigation and straightforward forms that work seamlessly in both Traditional Chinese and English

**Complexity Level**: Light Application (multiple features with basic state)
  - The app needs to handle form submissions, data persistence, and viewing of reports, but doesn't require complex authentication or multi-user workflows

## Essential Features

### Submit Defection Report
- **Functionality**: Secure form for submitting detailed defection information including personal details, intelligence data, and contact preferences. Automatically generates unique account credentials for the user.
- **Purpose**: Primary function - allows individuals to safely document their intention to defect or report intelligence while receiving unique login credentials
- **Trigger**: User clicks "Submit Report" or "提交報告" button from main screen
- **Progression**: Main view → Form with sections (Personal Info, Intelligence Details, Contact) → Review → Submit → Confirmation with Report ID + Account Credentials (username/password)
- **Success criteria**: Report saved with unique ID, user receives generated username and password, credentials securely stored, can login to view their report

### Dual-Role Login System
- **Functionality**: Two-tier authentication - standard users login with auto-generated credentials (can only view their own reports), admin account (howard/howard) can view all reports
- **Purpose**: Secure access control that separates user reports from admin oversight while eliminating shared password vulnerabilities
- **Trigger**: User clicks on "Reports" tab without being authenticated
- **Progression**: Reports tab click → Login page with User/Admin tabs → Enter credentials → Authenticate → Access dashboard (filtered by role)
- **Success criteria**: 
  - Users can only access their own submitted reports using generated credentials
  - Admin account (howard/howard) can access all reports
  - Failed login attempts show clear error messages
  - Logout functionality works for both roles

### View Reports Dashboard
- **Functionality**: Role-based dashboard - users see only their own reports, admin sees all reports with management capabilities
- **Purpose**: Allows reviewing submitted intelligence reports with appropriate access controls
- **Trigger**: Authenticated user/admin navigates to "Reports" tab
- **Progression**: Dashboard → Filtered report list (own reports for users, all reports for admin) → Click report → Detail view → Return to list
- **Success criteria**: 
  - Users see only reports they submitted
  - Admin sees all reports from all users
  - Reports searchable by ID/name/category
  - Dashboard clearly indicates user role (User vs Admin)
  - Delete function only available to admin

### Report Detail View
- **Functionality**: Comprehensive view of a single report with all submitted information
- **Purpose**: Review complete details of defection reports for assessment
- **Trigger**: User clicks on a report card from the dashboard
- **Progression**: Report card click → Full detail modal/page → View all sections → Close/return
- **Success criteria**: All report data visible, formatted clearly, easy to navigate

### PLA Contact Information
- **Functionality**: Display official PLA contact methods including hotlines, emails, and regional offices
- **Purpose**: Provide legitimate contact channels for users to reach relevant authorities
- **Trigger**: User navigates to "Contact" tab
- **Progression**: Contact tab → View contact methods → Copy contact info → Use contact method
- **Success criteria**: All contact information clearly displayed, copy-to-clipboard functionality works

### App Administrator Contact
- **Functionality**: Display app owner's GitHub profile and contact information
- **Purpose**: Allow users to reach the app administrator for technical support or assistance
- **Trigger**: Automatically displayed at top of Contact tab when available
- **Progression**: Contact tab → View admin card → Copy admin email → Contact admin
- **Success criteria**: Owner info fetched from spark.user(), displayed with avatar and email, copy functionality works

## Edge Case Handling

- **Empty State** - Show helpful guidance when no reports exist yet (differs for users vs admin)
- **Form Validation** - Prevent submission with missing required fields, show clear error messages
- **Long Text Content** - Truncate and provide "read more" for lengthy intelligence descriptions
- **Mobile Responsiveness** - Ensure forms work smoothly on smaller screens with proper keyboard handling
- **Data Persistence** - All reports and credentials stored using useKV hook for automatic persistence
- **Credential Generation** - Each report submission generates unique random username (8 chars) and password (12 chars)
- **Login Protection** - Reports tab shows different data based on role (user vs admin)
- **Invalid Credentials** - Clear error messages for wrong username/password combinations
- **Account Not Found** - Specific error when username doesn't exist in system
- **Password Security** - Generated passwords shown only once during submission, cannot be recovered
- **Role Indication** - Header clearly shows current user role and username when authenticated
- **Access Control** - Users cannot delete reports, admin can delete any report
- **Security Notice** - Prominent warning about saving credentials and data storage practices

## Design Direction

The design should evoke trust, security, and professionalism - serious and dignified like government/military applications, with a modern edge that feels current and secure. A minimal interface better serves the core purpose, avoiding distraction and maintaining focus on the critical information being handled.

## Color Selection

Triadic color scheme using navy blue (authority/trust), crimson red (urgency/importance), and gold accents (honor/value) to communicate the serious, official nature of the application.

- **Primary Color**: Navy Blue (oklch(0.35 0.08 250)) - Represents authority, trustworthiness, and official government/military associations
- **Secondary Colors**: 
  - Deep Slate (oklch(0.25 0.02 250)) - Supporting neutral for backgrounds and less prominent elements
  - Crimson (oklch(0.50 0.20 25)) - For urgent or important markers
- **Accent Color**: Gold (oklch(0.75 0.15 85)) - Highlights important actions and success states, represents honor and value
- **Foreground/Background Pairings**:
  - Background (White oklch(0.98 0 0)): Navy text (oklch(0.25 0.08 250)) - Ratio 8.2:1 ✓
  - Card (Light Gray oklch(0.97 0.005 250)): Navy text (oklch(0.25 0.08 250)) - Ratio 8.0:1 ✓
  - Primary (Navy oklch(0.35 0.08 250)): White text (oklch(0.98 0 0)) - Ratio 7.5:1 ✓
  - Secondary (Deep Slate oklch(0.25 0.02 250)): White text (oklch(0.98 0 0)) - Ratio 10.8:1 ✓
  - Accent (Gold oklch(0.75 0.15 85)): Navy text (oklch(0.25 0.08 250)) - Ratio 4.8:1 ✓
  - Destructive (Crimson oklch(0.50 0.20 25)): White text (oklch(0.98 0 0)) - Ratio 5.2:1 ✓

## Font Selection

Typography should convey clarity, authority, and modernity - using Noto Sans TC for Traditional Chinese (official government standard) paired with Inter for English (clean, professional, excellent readability).

- **Typographic Hierarchy**:
  - H1 (Page Title): Noto Sans TC Bold / 32px / -0.02em letter spacing
  - H2 (Section Headers): Noto Sans TC SemiBold / 24px / -0.01em letter spacing
  - H3 (Card Titles): Noto Sans TC Medium / 18px / normal letter spacing
  - Body (Form Fields, Content): Noto Sans TC Regular / 16px / normal letter spacing / 1.6 line height
  - Small (Labels, Metadata): Noto Sans TC Regular / 14px / normal letter spacing
  - Button Text: Noto Sans TC Medium / 16px / normal letter spacing

## Animations

Subtle and purposeful animations that communicate state changes without drawing excessive attention - professional transitions that reinforce the secure, stable nature of the platform.

- **Purposeful Meaning**: Motion should feel deliberate and controlled, like secure systems - smooth state transitions that build confidence rather than flashy effects that diminish trust
- **Hierarchy of Movement**: 
  - Form validation feedback (immediate, 150ms)
  - Card hover states (subtle lift, 200ms)
  - Page transitions (smooth fade, 300ms)
  - Success confirmations (gentle scale + fade, 400ms)

## Component Selection

- **Components**:
  - **Forms**: Input, Textarea, Label, Select for structured data collection
  - **Cards**: Card components for report display in dashboard with hover states
  - **Dialog**: For report detail views and confirmation modals
  - **Tabs**: For organizing form sections and dashboard views
  - **Badge**: For status indicators (新提交, 已審核, etc.)
  - **Button**: Primary (submit actions), Secondary (navigation), Ghost (utility actions)
  - **Separator**: For visual section breaks in forms
  - **ScrollArea**: For long report lists and detail views
  
- **Customizations**:
  - Custom report card component with status indicators and priority markers
  - Bilingual text components that handle TC/EN switching gracefully
  - Form section wrapper with progressive disclosure
  
- **States**:
  - Inputs: Clear focus states with navy ring, error states with crimson border
  - Buttons: Subtle scale on hover (102%), pressed state with darker shade
  - Cards: Gentle elevation on hover (shadow), active state with accent border
  
- **Icon Selection**:
  - Shield (security/protection)
  - FileText (reports/documents)
  - User (personal information)
  - Info (intelligence details)
  - CheckCircle (confirmation/success)
  - Warning (alerts/validation)
  - Lock (authentication/security)
  - SignOut (logout)
  - Eye/EyeSlash (show/hide password)
  
- **Spacing**: 
  - Container padding: p-6 (24px)
  - Card padding: p-4 (16px)
  - Form field gaps: gap-4 (16px)
  - Section separations: gap-8 (32px)
  
- **Mobile**: 
  - Mobile-first with single column forms on small screens
  - Dashboard switches from grid to stack layout below 768px
  - Bottom sheet dialogs on mobile instead of centered modals
  - Larger touch targets (min 44px) for all interactive elements

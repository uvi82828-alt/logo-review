# Logo Review - Event Tracking Documentation

## Overview
This document describes all event tracking implemented in Logo Review using Google Analytics 4 (GA4).

## Setup

### Environment Variable
Add to `.env.local`:
```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Files Created
- `/lib/analytics.ts` - Event tracking utility functions
- `/components/google-analytics.tsx` - GA4 script loader

---

## Event Categories

| Category | Description | Usage |
|----------|-------------|-------|
| `engagement` | User engagement actions | FAQ expand, CTA clicks |
| `conversion` | Key business actions | Analysis, registration |
| `error` | Error tracking | Analysis failures |
| `navigation` | Page navigation | Page views |

---

## Events Implemented

### 1. Logo Analysis Flow

#### `logo_upload`
- **Category**: `engagement`
- **Trigger**: User uploads a logo file
- **Parameters**:
  - `file_format`: File extension (jpg/png/svg)
  - `file_size_kb`: File size in KB
- **Location**: `app/page.tsx` - `handleUpload()`

#### `logo_analyze_start`
- **Category**: `conversion`
- **Trigger**: Analysis API call starts
- **Location**: `app/page.tsx` - `handleUpload()`

#### `logo_analyze_success`
- **Category**: `conversion`
- **Trigger**: Analysis completes successfully
- **Parameters**:
  - `analysis_id`: Unique analysis ID
  - `overall_score`: Overall score (0-100)
- **Location**: `app/page.tsx` - `handleUpload()`

#### `logo_analyze_error`
- **Category**: `error`
- **Trigger**: Analysis fails
- **Parameters**:
  - `event_label`: Error message
- **Location**: `app/page.tsx` - `handleUpload()`

---

### 2. Share Functionality

#### `share_click`
- **Category**: `engagement`
- **Trigger**: User clicks "Share Report" button
- **Location**: `app/report/[id]/page.tsx` - `handleShare()`

#### `share_copy`
- **Category**: `engagement`
- **Trigger**: Share link copied to clipboard
- **Parameters**:
  - `analysis_id`: Analysis ID being shared
- **Location**: `app/report/[id]/page.tsx` - `handleShare()`

#### `share_link_generated`
- **Category**: `conversion`
- **Trigger**: Share link created
- **Location**: Backend API (when implemented)

---

### 3. Navigation & Engagement

#### `cta_click`
- **Category**: `engagement`
- **Trigger**: CTA button clicked
- **Parameters**:
  - `cta_label`: Button text
  - `cta_location`: Location on page
- **Locations**: 
  - `app/page.tsx` - Final CTA section

#### `faq_expand`
- **Category**: `engagement`
- **Trigger**: FAQ item expanded
- **Parameters**:
  - `event_label`: FAQ question text
- **Location**: `app/page.tsx` - FAQ section

#### `view_report`
- **Category**: `engagement`
- **Trigger**: Report page loaded
- **Parameters**:
  - `analysis_id`: Analysis ID
  - `overall_score`: Overall score
- **Location**: `app/report/[id]/page.tsx` - `fetchReport()`

---

### 4. User Authentication (Future)

#### `register_start`
- **Category**: `conversion`
- **Trigger**: Registration form opened

#### `register_success`
- **Category**: `conversion`
- **Trigger**: User registration completed
- **Parameters**:
  - `event_label`: User ID

#### `login_start`
- **Category**: `conversion`
- **Trigger**: Login form opened

#### `login_success`
- **Category**: `conversion`
- **Trigger**: Login successful
- **Parameters**:
  - `event_label`: User ID

---

## Usage Example

```typescript
import { analytics } from '@/lib/analytics';

// Track logo upload
analytics.trackLogoUpload('png', 1024);

// Track analysis success
analytics.trackAnalyzeSuccess('ana_abc123', 78);

// Track CTA click
analytics.trackCtaClick('Start Free Analysis', 'hero');
```

---

## GA4 Dashboard Setup

### Recommended Custom Dimensions
1. `file_format` - Logo file format
2. `overall_score_range` - Score bucket (0-39, 40-59, 60-79, 80-100)
3. `cta_location` - Where CTA was clicked

### Recommended Conversions
Mark these events as conversions in GA4:
- `logo_analyze_success` - Primary conversion
- `register_success` - Secondary conversion
- `share_link_generated` - Engagement conversion

### Recommended Goals
1. **Analysis Completion Rate**: `logo_analyze_start` → `logo_analyze_success`
2. **Share Rate**: `logo_analyze_success` → `share_click`
3. **Registration Rate**: `register_start` → `register_success`

---

## Testing Events

### Development Mode
Events are logged to console in development:
```
[Analytics] logo_upload { category: 'engagement', file_format: 'png', file_size_kb: 1024 }
```

### Production Verification
1. Open GA4 Real-Time dashboard
2. Perform actions on the site
3. Verify events appear within seconds

### GA4 Debug Mode
Add `?_dbg=1` to URL to enable GA4 debug mode.

---

## Privacy Compliance

### Cookie Consent
- GA4 requires cookie consent in EU/UK
- Implement cookie banner before enabling GA4
- See `/app/privacy/page.tsx` for policy

### Data Retention
- GA4 default: 2 months
- Recommended: 14 months for better analysis

### PII Protection
- Do NOT send email addresses or names in events
- Use anonymized user IDs only
- File names are NOT tracked

---

## Maintenance

### Adding New Events
1. Add event name to `EventAction` in `/lib/analytics.ts`
2. Create convenience function in `analytics` object
3. Call from appropriate component
4. Update this documentation

### Event Naming Convention
- Use snake_case: `logo_upload`
- Be descriptive: `logo_analyze_success`
- Include context: `cta_click`

---

**Last Updated**: 2026-07-25  
**Author**: 开尚书  
**Status**: ✅ Implemented

# Build Errors Fix Guide

## Step 1: Install Missing Packages
Run this command:
```bash
npm install
```

## Step 2: Fix Type Errors

### Fix SocialProof savings property
The `savings` property doesn't exist on all testimonial types. Make it optional by checking if it exists before using it.

### Fix PerformanceMonitor domLoading
Already fixed - using `domContentLoadedEventStart` instead.

### Fix unused imports
Remove unused imports from files.

## Step 3: Clean package.json duplicates
The package.json has duplicate entries that need to be removed.


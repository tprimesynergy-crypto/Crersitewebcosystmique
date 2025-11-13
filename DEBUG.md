# Debugging Empty Preview

## Steps to Debug:

1. **Open Browser Console (F12)**
   - Check for any red error messages
   - Look for React errors
   - Check for import/module errors

2. **Check Network Tab**
   - Verify all files are loading (200 status)
   - Check if CSS files are loading
   - Check if JS files are loading

3. **Common Issues:**
   - Missing ThemeProvider (FIXED)
   - Builder.init with invalid key (FIXED)
   - Import path errors
   - CSS not loading

## Quick Test:

Add this to `src/main.tsx` temporarily to test if React is mounting:

```tsx
console.log('Main.tsx loaded');
console.log('Root element:', document.getElementById('root'));
```


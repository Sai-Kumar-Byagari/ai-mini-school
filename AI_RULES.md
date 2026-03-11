Rules for AI agents:

1. Do not modify package.json unnecessary 
2. Do not delete files without instructions
3. Follow existing folder structure
4. Prefer reusable components
5. Keep components under 200 lines. if still required then try to maintain separate files. less code makes easy debugging.
6. Try to use hooks.
7. Use simple state management like useState, useReducer. If state management is growing bigger then use Redux.
8. Writes comments only for important functions. One liner comments should be enough.
9. Always try to maintain application consistent in terms of coding part and UI visiblity like deciding colors, fonts etc.
10. Try to code separate in backend also instead of heavy calculations in a single file.

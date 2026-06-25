# Local videos

Drop your own `.mp4` files into this folder, then register them in the matching
data file so they appear in the Videos gallery:

- AP Biology  → `src/data/biology.js`  (the `videos` array)
- AP Chemistry → `src/data/chemistry.js` (the `videos` array)

Add a local video like this:

```js
{
  id: 'my-lesson',
  title: 'My uploaded lesson',
  description: 'A short explanation of the topic.',
  type: 'local',
  src: '/videos/my-lesson.mp4', // path is relative to this public/ folder
}
```

Or embed a YouTube video like this:

```js
{
  id: 'photosynthesis-overview',
  title: 'Photosynthesis overview',
  description: 'A clear walkthrough of the light reactions.',
  type: 'youtube',
  src: 'dQw4w9WgXcQ', // just the YouTube video ID
}
```

> Note: this is a drop-in workflow for now. Letting students/teachers **upload**
> videos through the website itself requires a backend and is planned for a later
> phase.

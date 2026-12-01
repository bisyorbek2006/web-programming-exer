# Student Profile Editor

A beginner React project built with Vite. Edit the student details in the form
and the profile card updates immediately. The form validates required fields
and a 10-digit student ID, limits the bio to 200 characters, requires an image
upload with preview, and lets you add and remove optional skill tags. Academic
year is selected with a required Year 1–4 radio group.

## Run the project

1. Open a terminal in this folder.
2. Install the project packages:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Open the local URL printed by Vite in your browser.

To check the production build, run `npm run build`.
To run the interaction tests, run `npm test`.

The production build is published at
`https://bisyorbek2006.github.io/web-programming-exer/student-profile-editor/build/`.
Rebuild after changing the app so the published version stays up to date.

## Where to look

- `src/main.jsx` starts React and displays the `App` component.
- `src/App.jsx` stores the form values and contains the reusable
  `StudentProfileCard` component.
- `src/App.css` styles the editor and profile card.
- `src/index.css` sets page-wide styles.
- `tests/App.test.jsx` checks form validation and the main editing interactions.
- `index.html` provides the browser page and app title.
- `vite.config.js` configures Vite to use React.

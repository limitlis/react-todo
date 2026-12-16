# Todo List React App

A task manager built with React over eleven weeks of [Code the Dream](https://codethedream.org)'s React course. Log on, capture what you need to do, set priorities, and use the **Do It** page to work through tasks one at a time with a motivational GIF.

## Screenshots
![App main page in dark mode](<screenshots/Screenshot 2026-12-15 at 10.17.47 PM.png>) 
![App main page in light mode](<screenshots/Screenshot 2026-12-15 at 10.18.06 PM.png>) 
![App main page in mobile responsive view](<screenshots/Screenshot 2026-12-15 at 10.18.36 PM.png>) 
![Do it page in dark mode, mobile](<screenshots/Screenshot 2026-12-15 at 10.19.37 PM.png>) 
![Do it page in light mode, mobile](<screenshots/Screenshot 2026-12-15 at 10.20.41 PM.png>)

## Links
- **Live site:** [ctd-todo.netlify.app](https://ctd-todo.netlify.app)
- **Source:** [github.com/limitlis/react-todo](https://github.com/limitlis/react-todo)
- **Author:** [limitlis.com](https://limitlis.com)

## Features

- **Todos:** add, edit inline, complete and uncomplete. Changes show right away and roll back if saving fails.
- **Priority:** a one-click button cycles medium, high and low. Set it when creating a todo or any time before completing it.
- **Find and organize:** debounced search; Active, Completed and All tabs; sorting by date, title or priority.
- **Do It page:** one todo at a time, highest priority first, with a looping GIF. Skip what's blocked, mark what's done and get confetti.
- **Profile:** totals and completion progress.
- **Accounts:** log on and off, with protected pages that require a session.
- **Safe input handling:** required fields, length limits, cleaned text and error messages that don't expose server details.
- **Responsive design:** works on phones and desktops, with light and dark themes.

## Technologies learned and applied

| Area | What I used | Where it shows up |
|---|---|---|
| Components and state | React 19, props, controlled forms, custom hooks | Todo list, inline editing, debounced search |
| Complex state | `useReducer`, `useMemo`, `useContext` | Todo actions, derived lists, authentication |
| Routing | React Router | Protected routes, status filter in the URL |
| Working with an API | `fetch`, CSRF tokens, cookies, optimistic updates | Loading and saving todos |
| Styling | Tailwind CSS 4 | Theme tokens, responsive layout, animations |
| Third-party services | GIPHY API, canvas-confetti | Do It page |
| Tooling and hosting | Vite, oxlint, Netlify (with an edge function) | Builds, linting, deployment |

## Challenges and solutions

**Logging on from the deployed site.** The API lives on a different host, so its session cookie could be rejected by the browser on Netlify. I proxy `/api/*` through a Netlify edge function that removes the cookie's `Domain` attribute, matching what the Vite dev proxy does locally.

**Keeping the screen still while content loads.** The GIF arrives after the page does. A fixed-size frame with a skeleton loader holds its place.

**Sorting by priority.** Priority is something I noticed in the datamodel but had to figure out through some trial-and-error since there wasn't any API docs that I could find (swagger, etc) it was vital to add in order to have the focused "Do It" page which helps motivate users to accomplish their highest priority tasks one-at-a-time.

**Cycling through priorities without extra requests.** Tapping from medium to low passes through high. The button state updates instantly but is throttled to avoid spamming the API with requests, then saving only the final choice.

**Working within GIPHY's limits.** The free key allows 100 requests an hour, and the random endpoint has no option to exclude GIFs. The app requests a new GIF only when the task changes, and retries once if it gets one reserved for the "nothing to do" screen.

## Design Decisions

My design direction was based on ease of use. I was going for a responsive & clean layout for the main todo creation page complete with subtle animations. I initially added MuCSS (a micro CSS framework) in week 7 mainly to quickly and easily get a dark mode out of the box. But for the last week I dropped it in favor of Tailwind which I chose due to being familiar with it and having prior experience with it. This allowed me the flexibility to build out the interface I had invisioned, as well as have it be responsive and support dark mode. Whenever possible I opted to use Tailwind's `@apply` utility to have named classes to keep the component code cleaner.

I also like how Tailwind's design system helps keep the interface consistent. Whether that's colors, border radiuses, spacing, etc. 

## My role and contributions

This is a solo course project. I built the app week-by-week, responding to mentor and automated review feedback, from a first static list through server data, reducers, authentication and routing, to a restyle and deployment. 

## How I grew

Prior to the Code the Dream course I hadn't really touched React; primarily having worked in Angular and Vue. So this was a bit of a departure from my norm. Although there are some concepts/patterns that seem similar to Vue, React does things differently than what I'm used to so it was a steep learning curve for me.


## Future enhancements

- Due dates and reminders (needs backend support)
- Automated tests for the reducer, validation and main user flows
- Delete todos from the interface
- Pagination controls for long lists
- A pause control for the looping GIF
- Keyboard control
- Offline support through a service worker with precaching

## Running it locally

You need Node 20.19+ or 22.12+, and access to the Code the Dream task API (the backend is not part of this repository).

```bash
npm install
```

Create a `.env` file, and set the same variables in Netlify for deploys:

- `VITE_TARGET`: the backend API URL.
- `VITE_GIPHY_API_KEY`: a [GIPHY API key](https://developers.giphy.com/) for the Do It page. The page works without it, minus the GIFs.

```bash
npm run dev
```

The app runs at http://localhost:3001. Other scripts: `npm run lint`, `npm run build` and `npm run preview`.

## License

MIT licensed.
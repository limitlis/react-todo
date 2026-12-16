export default function AboutPage() {
    return (
        <>
            <main className="shell page">
                <div className="page-header block">
                    <h1 className="page-title">About</h1>
                    <p className="page-subtitle">ToDo app built for Code the Dream's React course.</p>
                </div>

                <section className="card prose-section p-5 sm:p-6">
                    <h3>What it does</h3>
                    <p>
                        A simple todo task manager: log on, add the things you need to get
                        done, and check them off as you go.
                    </p>
                </section>

                <section className="card prose-section p-5 sm:p-6">
                    <h3>Features</h3>
                    <ul>
                        <li>Add new todos with a validated title</li>
                        <li>Mark todos as complete</li>
                        <li>Edit a todo's title inline, with the option to cancel</li>
                        <li>Sort todos by field and direction</li>
                        <li>Filter todos with a debounced search box</li>
                        <li>Access Todo list from any device</li>
                        <li>Motivational "Do it" page with random gifs</li>
                    </ul>
                </section>

                <section className="card prose-section p-5 sm:p-6">
                    <h3>Technologies used</h3>
                    <ul>
                        <li>
                            <strong>React</strong>: component-based UI, with hooks,
                            <code>useReducer</code> for todo state, and
                            <code>useContext</code> for authentication
                        </li>
                        <li>
                            <strong>React Router</strong>: client-side routing between
                            the home, todos, login, and about pages
                        </li>
                        <li>
                            <strong>Vite</strong>: fast dev server and production builds
                        </li>
                        <li>
                            <strong>Tailwind CSS</strong>: utility-first styling
                        </li>
                        <li>
                            <strong>oxlint</strong>: linting
                        </li>
                        <li>
                            <strong>Netlify</strong>: hosting
                        </li>
                        <li>
                            <strong>Giphy</strong>: displaying random gifs
                        </li>
                    </ul>
                </section>

                <section className="prose-section p-1">
                    <h3>Links</h3>

                    <ul>
                        <li>
                            Source: <a href="https://github.com/limitlis/react-todo" target='_blank' rel='nofollow external'>github.com/limitlis/react-todo</a>
                        </li>
                        <li>
                            Created By: <a href="https://limitlis.com" target='_blank' rel='author external'>limitlis.com</a>
                        </li>
                        <li>
                            Code the Dream: <a href="https://codethedream.org" target='_blank' rel='nofollow external'>codethedream.org</a>
                        </li>
                    </ul>
                </section>
            </main>
        </>
    );
}

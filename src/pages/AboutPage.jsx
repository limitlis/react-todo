export default function AboutPage() {
    return (
        <>
            <hr />
            <main className="container">
                <hgroup>
                    <h2>About</h2>
                    <p>ToDo app built for Code the Dream's React course.</p>
                </hgroup>

                <section>
                    <h3>What it does</h3>
                    <p>
                        A simple todo task manager: log on, add the things you need to get
                        done, and check them off as you go.
                    </p>
                </section>

                <section>
                    <h3>Features</h3>
                    <ul>
                        <li>Add new todos with a validated title</li>
                        <li>Mark todos as complete</li>
                        <li>Edit a todo's title inline, with the option to cancel</li>
                        <li>Sort todos by field and direction</li>
                        <li>Filter todos with a debounced search box</li>
                        <li>Access Todo list from any device</li>
                    </ul>
                </section>

                <section>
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
                            <strong>MUCSS</strong>: lightweight classless CSS styling
                        </li>
                        <li>
                            <strong>oxlint</strong>: linting
                        </li>
                    </ul>
                </section>
            </main>
        </>
    );
}

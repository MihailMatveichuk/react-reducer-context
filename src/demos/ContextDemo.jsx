import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function Preview() {
    const theme = useContext(ThemeContext);
    const dark = theme === "dark";

    return (
        <p className={dark ? "rounded bg-slate-800 p-3 text-white" : "rounded bg-slate-100 p-3"}>
            {dark ? "Тёмная тема" : "Светлая тема"}
        </p>
    );
}

export function ContextDemo() {
    const [theme, setTheme] = useState("light");

    return (
        <section>
            <h2>useContext · Область действия темы</h2>
            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                Переключить тему
            </button>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <h3>Внутри провайдера</h3>
                    <ThemeContext.Provider value={theme}>
                        <Preview />
                    </ThemeContext.Provider>
                </div>
                <div>
                    <h3>За пределами провайдера</h3>
                    <Preview />
                </div>
            </div>
        </section>
    );
}

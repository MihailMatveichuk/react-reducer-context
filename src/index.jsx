import { ContextDemo } from "./demos/ContextDemo";
import { ReducerDemo } from "./demos/ReducerDemo";
import { SharedCartDemo } from "./demos/SharedCartDemo";

export default function ReducerContextLesson() {
    return (
        <main className="min-h-screen bg-neutral-100 p-6">
            <div className="grid max-w-3xl gap-6 [&_section]:space-y-3 [&_section]:rounded-2xl [&_section]:bg-white [&_section]:p-4 [&_section]:shadow-sm [&_h2]:font-semibold [&_button]:mr-2 [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-1 disabled:[&_button]:opacity-50">
                <h1 className="text-xl font-semibold">useReducer и useContext</h1>
                <ReducerDemo />
                <ContextDemo />
                <SharedCartDemo />
            </div>
        </main>
    );
}

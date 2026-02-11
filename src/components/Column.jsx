// import { useStore } from "../store";
// import "./Column.css";
// import Task from "./Task";
// import { shallow } from "zustand/shallow";

// export default function Column({ state }) {
//   const tasks = useStore((store) =>
//     store.tasks.filter((task) => task.state === state),
//     shallow
//   );
//   return (
//     <div className="column">
//       <p>{state}</p>
//       {tasks.map((task) => (
//         <Task title={task.title} key={task.title} />
//       ))}
//     </div>
//   );
// }

import {useState} from "react";
import {useStore} from "../store";
import "./Column.css";
import Task from "./Task";
import classNames from "classnames";

export default function Column({state}) {
    const [text, setText] = useState("");
    const [open, setOpen] = useState(false);
    const [drop, setDrop] = useState(false);

    const tasks = useStore((store) => store.tasks);
    const addTask = useStore((store) => store.addTask);
    const setDraggedTask = useStore((store) => store.setDraggedTask);
    const moveTask = useStore((store) => store.moveTask);
    const draggedTask = useStore((store) => store.draggedTask);

    const filteredTasks = tasks.filter((task) => task.state === state);

    return (
        <div
            className={classNames("column", {drop})}
            onDragOver={(e) => {
                e.preventDefault();
                setDrop(true);
            }}
            onDragLeave={(e) => {
                e.preventDefault();
                setDrop(false);
            }}
            onDrop={() => {
                setDrop(false)
                moveTask(draggedTask, state);
                setDraggedTask(null);
            }}
        >
            <div className="titleWrapper">
                <p>{state}</p>
                <button onClick={() => setOpen(true)}>Add Task</button>
            </div>
            {filteredTasks.map((task) => (
                <Task title={task.title} key={task.title}/>
            ))}
            {open && (
                <div className="Modal">
                    <div className="modalContent">
                        <input onChange={(e) => setText(e.target.value)} value={text}/>
                        <button
                            onClick={() => {
                                addTask(text, state);
                                setText("");
                                setOpen(false);
                            }}
                        >
                            Submit
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

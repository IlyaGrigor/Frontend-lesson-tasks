
import {Button} from "./Button.tsx";
import {Task} from "./App.tsx";


export type TaskToRenderType = {
    tasks: Task[];
    deleteTask: (taskId: number) => void;
}

export const TaskToRender = ({tasks, deleteTask}: TaskToRenderType) => {
    return (
        tasks.length === 0
            ? <span>No tasks found.</span>
            : <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <input type="checkbox" checked={task.isDone}/>
                        <span>{task.title}</span>
                        <Button title={"x"} onClick={ ( ) => deleteTask(task.id) }></Button>
                    </li>
                ))}
            </ul>
    )
}
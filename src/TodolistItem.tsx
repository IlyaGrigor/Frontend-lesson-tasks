import {Task} from "./App.tsx";
import { Button } from "./Button.tsx";

type Props = {
    title: string
    tasks: Task[]
    date?: string
}


export const TodolistItem = ({title, tasks, date}: Props) => {
    return (
        <div>
            <h3>{title}</h3>
            <div>
                <input/>
                <Button title={'+'}/>
            </div>
            {tasks.length === 0
            ? <span>No tasks found.</span>
            : <ul>
                    {tasks.map((task) => {
                        // debugger
                        return (
                            <li key={task.id}>
                                <input type="checkbox" checked={task.isDone}/>
                                <span>{task.title}</span>
                            </li>
                        )
                    })}
                </ul>}
            <div>
                <Button title={'All'}/>
                <Button title={'Active'}/>
                <Button title={'Completed'}/>
                <div>{date}</div>
            </div>
        </div>
    )
}
import {FilterValues, Task} from "./App.tsx";
import { Button } from "./Button.tsx";
import {TaskToRender} from "./TaskToRender.tsx";

type Props = {
    title: string
    tasks: Task[]
    date?: string
    deleteTask: (taskId: number) => void;
    changeFilter: (Filter: FilterValues) => void;
}


export const TodolistItem = ({title, tasks, date, deleteTask, changeFilter}: Props) => {
    return (
        <div>
            <h3>{title}</h3>
            <div>
                <input/>
                <Button title={'+'}/>
            </div>
            <TaskToRender tasks={tasks} deleteTask={deleteTask} />
            <div>
                <Button title={'All'} onClick={()=>changeFilter('all')}/>
                <Button title={'Active'} onClick={()=>changeFilter('active')}/>
                <Button title={'Completed'} onClick={()=>changeFilter('completed')}/>
                <div>{date}</div>
            </div>
        </div>
    )
}
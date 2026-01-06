import './App.css'
import {TodolistItem} from "./TodolistItem.tsx";
import {useState} from "react";

export type Task = {
    title: string,
    id: number,
    isDone: boolean,
}

export type FilterValues = 'all' | 'active' | 'completed'


export const App = () => {

    const [tasks_1, setTasks_1] = useState<Task[]>([
        {id: 1, title: 'HTML&CSS', isDone: false},
        {id: 2, title: 'JS', isDone: false},
        {id: 3, title: 'REACT', isDone: true},
        {id: 4, title: 'Redux', isDone: false}
    ])


    const [filter, setFilter] = useState<FilterValues>("all");


    const deleteTask = (taskId: number) => {
        const filteredTasks = tasks_1.filter((task) => task.id !== taskId)
        setTasks_1(filteredTasks)
    }

    const changeFilter = (filterValues: FilterValues) => {
        setFilter(filterValues)
    }

    let filteredTasks = tasks_1
    if (filter === "active") {
        filteredTasks = tasks_1.filter((task) => !task.isDone)
    }
    if (filter === "completed") {
        filteredTasks = tasks_1.filter((task) => task.isDone)

    }


    return (
        <>
            <div className="app">
                <TodolistItem title='What to learn'
                              tasks={filteredTasks}
                              date='30.12.2025'
                              deleteTask={deleteTask}
                              changeFilter={changeFilter}
                />
            </div>
        </>
    )
}



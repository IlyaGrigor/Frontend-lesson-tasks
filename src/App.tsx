import './App.css'
import {TodolistItem} from "./TodolistItem.tsx";

export type Task = {
    title: string,
    id: number,
    isDone: boolean,
}


export const App = () => {
    const tasks_1: Task[] = [
        {id: 1, title: 'HTML&CSS', isDone: false},
        {id: 2, title: 'JS', isDone: false},
        {id: 3, title: 'REACT', isDone: true},
        {id: 4, title: 'Redux', isDone: false}
    ]

    const tasks_2: Task[] = []

    return (
        <>
            <div className="app">
                <TodolistItem title='What to learn' tasks={tasks_1} date='30.12.2025'/>
                <TodolistItem title='Songs' tasks={tasks_2}/>
            </div>
        </>
    )
}



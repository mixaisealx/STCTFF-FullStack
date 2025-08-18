import React, { MutableRefObject, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './stctff.css';

import GreetingPage from './Pages/GreetingPage';
import AccountPage from './Pages/AccountPage';
import TaskPage from './Pages/TaskPage';
import Error404 from './Pages/Error404';

interface IAppContext {
    username: MutableRefObject<string> | undefined,
    auth_token: any,
    set_auth_token: any,
    acc_expire: MutableRefObject<number> | undefined,
    task_text: any,
    task_answer: MutableRefObject<string | null> | undefined
}
  
export const UserContext =  React.createContext<IAppContext>({
    username: undefined, 
    auth_token: undefined, 
    set_auth_token: undefined, 
    acc_expire: undefined,
    task_text: undefined, 
    task_answer: undefined
});

function App() {
    const username = useRef("");
    const [auth_token, set_auth_token] = useState(null);
    const acc_expire = useRef(0);
    const task_text = useRef(null);
    const task_answer  = useRef(null);

    return (
		<BrowserRouter>
            <UserContext.Provider value={{ 
                username: username, 
                auth_token: auth_token, 
                set_auth_token: set_auth_token, 
                acc_expire: acc_expire, 
                task_text: task_text, 
                task_answer: task_answer 
                }}>
                <Routes>
                <Route path="/" element={
                        auth_token === null ? <GreetingPage /> : <TaskPage/>
                    } />
                    <Route path="/account" element={
                        <AccountPage/> 
                    } />
                    <Route path="*" element={
                        <Error404/>
                    } />
                </Routes>
            </UserContext.Provider>
		</BrowserRouter>
    );
}

export default App;

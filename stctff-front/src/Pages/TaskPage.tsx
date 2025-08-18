import React, { useEffect, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from "../App";

import './TaskPage.css';

import { api_getTask, api_submitSolution } from "../api";

function TaskPage() {
	useEffect(() => {
		document.body.classList.add("taskpage_body_class");
		return () => {
			document.body.classList.remove("taskpage_body_class");
		}
	},[])

	const navigate = useNavigate();
	const redirectToAccountPage = () => { 
		navigate('/account');
	}

	const context = useContext(UserContext);

	const [task_text, set_task_text] = useState([[{text:"Loading your task... Special for you! Please, wait.", style:"italic"}]]);
	const [show_submit, set_show_submit] = useState(context.task_answer?.current === null);

	if (context.task_text!.current === null) {
		api_getTask(context.auth_token).then((value) => {
			if (value["status"] !== "success") {
				window.alert("Your session is invalid. Log in to your account again.");
				context.set_auth_token(null);
				try {
					document.getElementById("taskpage_ansblock")!.classList.remove("taskpage_ansblock_disabled");
				} catch { }
				redirectToAccountPage();
				return;
			}
			context.task_text!.current = value.task;
			context.task_answer!.current = value.solution;
			set_task_text(value.task);
			if (value.solution !== null) {
				const input = document.getElementById("taskpage_answer")! as HTMLInputElement;
				input.value = value.solution;
				set_show_submit(false);
			}
			try {
				document.getElementById("taskpage_ansblock")!.classList.remove("taskpage_ansblock_disabled");
			} catch { }
		});
	} else if (task_text !== context.task_text!.current) {
		set_task_text(context.task_text!.current);
	}

	const onAnswerBlockRequested = () => {
		if (context.task_text!.current === null) {
			document.getElementById("taskpage_ansblock")!.classList.add("taskpage_ansblock_disabled");
		}
	};

	const onSubmit = () => {
		document.getElementById("taskpage_ansblock")!.classList.add("taskpage_ansblock_disabled");
		const input = document.getElementById("taskpage_answer")! as HTMLInputElement;
		api_submitSolution(context.auth_token, input.value).then((value) => {
			document.getElementById("taskpage_ansblock")!.classList.remove("taskpage_ansblock_disabled");
			if (value["status"] !== "success") {
				window.alert("Your session is invalid. Logout and Login to your account again.");
				return;
			}
			if (value.solved) {
				context.task_answer!.current = input.value;
				window.alert("Congratulations! You have solved the task correctly!");
				set_show_submit(false);
			} else {
				window.alert("Unfortunately, your solution is not right.");
			}
		});
	};

	return (
	<>
		<nav className="stctff_navbar taskpage_navbar">
			<h1 className="stctff_logo_text">ST --//-- CTF --/- F</h1>
			<button type="button" className="stctff_navbar_account_button" onClick={ redirectToAccountPage }>Account</button>
		</nav>
		<div id="taskpage_container">
			<section id="taskpage_section">
				<h1 id="taskpage_title">Your task</h1>
					{task_text.map((row,pkey) => { 
						return <p key={pkey}>{row.map((obj,rkey) => { 
							return (obj.style === "italic" ? <i key={rkey}>{obj.text}</i> : (obj.style === "strong" ? <strong key={rkey}>{obj.text}</strong> : obj.text)); 
						})}</p>;
					})}
				<div id="taskpage_ansblock" onMouseOver={onAnswerBlockRequested}>
					<input type="text" placeholder="Type your answer here" id="taskpage_answer" disabled={!show_submit} defaultValue={show_submit ? "" : context.task_answer!.current!}></input>
					<button type="button" id="taskpage_submit" className={ (show_submit ? "" : "taskpage_hider") } onClick={onSubmit}>Submit</button>
				</div>
			</section>
		</div>
	</>
	);
}

export default TaskPage;

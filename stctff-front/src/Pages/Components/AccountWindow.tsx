import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from "../../App";

import './AccountWindow.css';

function AccountWindow(props: {
	onProlongate: () => Promise<boolean>;
	onRemove: () => Promise<void>;
}) {
	const navigate = useNavigate();
	const redirectToMainPage = () => { 
		navigate('/');
	}

	const context = useContext(UserContext);
	const [expires, set_expires] = useState(context.acc_expire!.current)

	const doProlong = () => {
		if (context.acc_expire!.current < 30) {
			document.getElementById("accountpage_window")!.classList.add("accountpage_window_disabled");
			props.onProlongate().then((value) => {
				if (value) {
					context.acc_expire!.current = 30;
					set_expires(context.acc_expire!.current);
				} else {
					window.alert("The prolongation could not be completed.");
				}
				try {
					document.getElementById("accountpage_window")!.classList.remove("accountpage_window_disabled");
				} catch { }
			});
		} else {
			window.alert("The maximum prolongation period has already been set!");
		}
	};

	const doRemove = () => {
		const result = window.confirm("Do you really want to DELETE your account?");
		if (result === true) {
			document.getElementById("accountpage_window")!.classList.add("accountpage_window_disabled");
			props.onRemove().then(() => {
				try {
					document.getElementById("accountpage_window")!.classList.remove("accountpage_window_disabled");
				} catch { }
			});
		}
	};

	return (
	<div id="accountpage_window">
		<div id="accountpage_window_close" onClick={redirectToMainPage}></div>
		<h2 id="accountpage_window_title">Your account</h2>
		<p id="accountpage_username">{context.username?.current}</p>
		<div className="accountpage_margin-1_5">
			<div className="accountpage_window_button_container">
			<p className="accountpage_margin-0">Your account is about to expire in <strong>{expires}</strong> days.</p>
			<button type="button" id="accountpage_window_prolong" onClick={doProlong}>Prolong</button>
			</div>
			<p id="accountpage_window_subscript_text">If you want to continue using your account, you need to prolong it. The maximum period is 30 days.</p>
		</div>
		<div className="accountpage_window_button_container accountpage_margin-1_5">
			<p className="accountpage_margin-0">You cannot change your password.</p>
			<button type="button" id="accountpage_window_remove" onClick={doRemove}>Remove the account</button>
		</div>
		<button type="button" id="accountpage_window_go" onClick={redirectToMainPage}>Close and go to the task!</button>
	</div>
	);
}

export default AccountWindow;

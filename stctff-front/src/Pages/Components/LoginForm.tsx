import React, { useState } from "react";
import "./LoginForm.css";

function LoginForm(props: {
	onRegisterIntent: () => void;
	onLogin: (username: string, password: string) => Promise<boolean>;
}) {
	const [wrong_credintails, set_wrong_credintails] = useState(false);

	const loginAction = (event: any) => {
		event.preventDefault();
		const form_elements = event.target;
		document.getElementById("accountpage_loginform")!.classList.add("accountpage_loginform_disabled");
		
		props.onLogin(form_elements.accountpage_loginform_username.value, form_elements.accountpage_loginform_password.value)
			.then((value) => {
				set_wrong_credintails(!value);
				try {
					document.getElementById("accountpage_loginform")!.classList.remove("accountpage_loginform_disabled");
				} catch { }
			});
	};

	return (
		<form id="accountpage_loginform" onSubmit={loginAction}>
			<h3 id="accountpage_loginform_title">Login</h3>
			<input
				id="accountpage_loginform_username"
				type="text"
				placeholder="Username"
				minLength={4}
				maxLength={64}
				pattern={"[0-9a-zA-Z#\\$%&'\\(\\)\\*\\+\\-\\.\\/\\\\:<=>\\[\\]\\^_\\{\\|\\}~]+"}
				required
				className="accountpage_input_text"
			></input>
			<input
				id="accountpage_loginform_password"
				type="password"
				placeholder="Password"
				minLength={6}
				maxLength={32}
				pattern={"[0-9a-zA-Z#\\$%&'\\(\\)\\*\\+\\-\\.\\/\\\\:<=>\\[\\]\\^_\\{\\|\\}~!,;?@]+"}
				required
				className="accountpage_input_text"
			></input>
			<p id="accountpage_loginform_badaccount" style={{ display: wrong_credintails ? "block" : "none" }}>Such account does not exists!</p>
			<button type="submit" id="accountpage_loginform_submit">Authorize</button>
			<div id="accountpage_loginform_swmode_container">
				<p id="accountpage_loginform_swmode" onClick={props.onRegisterIntent}>I have no account yet...</p>
			</div>
		</form>
	);
}

export default LoginForm;

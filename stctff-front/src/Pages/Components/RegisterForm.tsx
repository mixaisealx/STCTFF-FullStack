import React, { useState, useRef } from 'react';
import './RegisterForm.css';

function RegisterForm(props:{ 
	onLoginIntent:() => void, 
	onRegister:(username: string, password: string) => Promise<boolean> 
}) {
	const regexp_username_pattern:string = "^[0-9a-zA-Z#\\$%&'\\(\\)\\*\\+\\-\\.\\/\\\\:<=>\\[\\]\\^_\\{\\|\\}~]+$";
	const regexp_password_pattern:string = "^[0-9a-zA-Z#\\$%&'\\(\\)\\*\\+\\-\\.\\/\\\\:<=>\\[\\]\\^_\\{\\|\\}~!,;?@]+$";
	
	const regexp_username = new RegExp(regexp_username_pattern);
	const regexp_password = new RegExp(regexp_password_pattern);

	const [username_message, set_username_message] = useState("");
	const onUsernameInput = (e: any) => {
		const value:string = e.target.value;
		if (value.length < 4) {
			set_username_message("Username length must be at least 4 characters!");
		} else if (value.length > 64) {
			set_username_message("Username length must be no longer than 64 characters!");
		} else if (!regexp_username.test(value)) {
			set_username_message("Username must consist only of uppercase and lowercase Latin letters, numbers, and the following characters: #$%&'()*+-./\\:<=>[]^_{|}~");
		} else {
			set_username_message("");
		}
	}

	const [password_message, set_password_message] = useState("");
	const [repassword_message, set_repassword_message] = useState(true);
	const current_password_value = useRef("")
	const current_repassword_value = useRef("");
	const onPasswordInput = (e: any) => {
		current_password_value.current = e.target.value;
		if (current_password_value.current.length < 6) {
			set_password_message("Password length must be at least 6 characters!");
		} else if (current_password_value.current.length > 32) {
			set_password_message("Password length must be no longer than 32 characters!");
		} else if (!regexp_password.test(current_password_value.current)) {
			set_password_message("Password must consist only of uppercase and lowercase Latin letters, numbers, and the following characters: !;?@#$%&'()*+-,./\\:<=>[]^_{|}~");
		} else {
			set_password_message("");
		}
		set_repassword_message(current_repassword_value.current === current_password_value.current);
	}
	
	const onRePasswordInput = (e: any) => {
		current_repassword_value.current = e.target.value;
		set_repassword_message(current_repassword_value.current === current_password_value.current);
	}

	const onClickSubmit = (e: any) => {
		if (username_message !== "" || password_message !== "" || !repassword_message) {
			e.preventDefault();
			window.alert("The registration form is filled out incorrectly! Pay attention to the red text.");
		}
	}

	const registerAction = (event: any) => {
		event.preventDefault();
		const form_elements = event.target;
		document.getElementById("accountpage_registerform")!.classList.add("accountpage_registerform");
		
		props.onRegister(form_elements.accountpage_registerform_username.value, form_elements.accountpage_registerform_password.value)
			.then((value) => {
				if (!value) {
					window.alert("Registration failed. Perhaps an account with such username already exists.");
					set_username_message("Seems like such username is already registered.");
				}
				try {
					document.getElementById("accountpage_registerform")!.classList.remove("accountpage_registerform");
				} catch { }
			});
	};

	return (
	<form id="accountpage_registerform" onSubmit={registerAction}>
	    <h3 id="accountpage_registerform_title">Register</h3>
	    <input id="accountpage_registerform_username" type="text" placeholder="Username" minLength={4} maxLength={64} pattern={regexp_username_pattern} required className="accountpage_input_text" onInput={onUsernameInput}></input>
	    <p className="accountpage_registerform_messsage" style={{display: (username_message === "" ? "none" : "block")}}>{username_message}</p>
	    <input id="accountpage_registerform_password" type="password" placeholder="Password" minLength={6} maxLength={32} pattern={regexp_password_pattern} required className="accountpage_input_text" onInput={onPasswordInput}></input>
	    <p className="accountpage_registerform_messsage" style={{display: (password_message === "" ? "none" : "block")}}>{password_message}</p>
	    <input type="password" placeholder="Password repeat" minLength={6} maxLength={32} pattern={regexp_password_pattern} required className="accountpage_input_text" onInput={onRePasswordInput}></input>
	    <p className="accountpage_registerform_messsage" style={{display: (repassword_message ? "none" : "block")}}>The passwords are not same!</p>
	    <button type="submit" id="accountpage_registerform_submit" onClick={onClickSubmit}>Create</button>
	    <div id="accountpage_registerform_swmode_container">
	        <p id="accountpage_registerform_swmode" onClick={ props.onLoginIntent }>I've got an account!</p>
	    </div>
	</form>
	);
}

export default RegisterForm;

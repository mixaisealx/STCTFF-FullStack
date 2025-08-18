import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";

import "./AccountPage.css";
import LoginForm from "./Components/LoginForm";
import RegisterForm from "./Components/RegisterForm";
import AccountWindow from "./Components/AccountWindow";

import { api_doLogin, api_doRegister, api_doLogout, api_doProlongate, api_doRemove } from "../api";

function AccountPage() {
	useEffect(() => {
		document.body.classList.add("accountpage_body_class");
		document.getElementById("root")!.classList.add("accountpage_root_class");
		return () => {
			document.body.classList.remove("accountpage_body_class");
			document.getElementById("root")!.classList.remove("accountpage_root_class");
		};
	}, []);

	const context = useContext(UserContext);

	const navigate = useNavigate();
	const redirectToMainPage = () => {
		navigate("/");
	};

	const [logged_in, set_logged_in] = useState(context.auth_token !== null);
	const [register_mode, set_register_mode] = useState(false);

	const toggleLoginMode = () => {
		if (!logged_in) {
			set_register_mode(!register_mode);
		} else {
			let result = window.confirm("Do you really want to log out of your account?");
			if (result === true) {
				api_doLogout(context.auth_token);
				context.set_auth_token(null);
				context.task_answer!.current = null;
				context.task_text!.current = null;
				set_logged_in(false);
			}
		}
	};

	const onLogin = (username: string, password: string): Promise<boolean> => {
		const doLoginWrapper = async (username: string, password: string): Promise<boolean> => {
			return api_doLogin(username, password).then((value) => {
				if (value["status"] === "success") {
					context.username!.current = username;
					context.set_auth_token(value["token"]);
					context.acc_expire!.current = value["expires"];
					set_logged_in(true);
					return true;
				} else {
					return false;
				}
			});
		};
		return doLoginWrapper(username, password);
	};

	const onRegister = (username: string, password: string): Promise<boolean> => {
		const doLoginWrapper = async (username: string, password: string): Promise<boolean> => {
			return api_doRegister(username, password).then((value) => {
				if (value["status"] === "success") {
					window.alert("The account has been successfully registered!");
					set_register_mode(false)
					return true;
				} else {
					return false;
				}
			});
		};
		return doLoginWrapper(username, password);
	};

	const onProlong = (): Promise<boolean> => {
		const doProlongate = async (): Promise<boolean> => {
			return api_doProlongate(context.auth_token).then((value) => {
				if (value["status"] === "badauth") {
					window.alert("Your session is invalid. Log in to your account again.");
				}
				return value["status"] === "success";
			});
		};
		return doProlongate();
	};

	const onRemove = (): Promise<void> => {
		const doRemoveWrapper = async (): Promise<void> => {
			return api_doRemove(context.auth_token).then((value) => {
				if (value["status"] !== "success") {
					window.alert("Your session is invalid. Log in to your account again.");
				}
				context.set_auth_token(null);
				context.task_answer!.current = null;
				context.task_text!.current = null;
				set_logged_in(false);
			});
		};
		return doRemoveWrapper();
	};

	return (
	<div id="accountpage_container">
		<nav className="stctff_navbar">
			<h1 className="stctff_logo_text" onClick={redirectToMainPage}>ST --//-- CTF --/- F</h1>
			<button type="button" className="stctff_navbar_account_button" onClick={toggleLoginMode}>{logged_in ? "Logout" : register_mode ? "Login" : "Register"}</button>
		</nav>
		<div id="accountpage_vertical_filler"></div>
		<div id="accountpage_vertical_container">
			{logged_in ? (
				<AccountWindow onProlongate={onProlong} onRemove={onRemove}/>
			) : register_mode ? (
				<RegisterForm onLoginIntent={toggleLoginMode} onRegister={onRegister} />
			) : (
				<LoginForm onRegisterIntent={toggleLoginMode} onLogin={onLogin} />
			)}
		</div>
		<footer className="stctff_footer">
			<div className="stctff_logo_image"></div>
			<div className="stctff_footer_credits">Development and design by mixaisealx (Mikhael)</div>
		</footer>
	</div>
	);
}

export default AccountPage;

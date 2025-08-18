import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Error404.css';

function Error404() {
	useEffect(() => {
		document.body.classList.add("error404page_body_class");
		return () => {
			document.body.classList.remove("error404page_body_class");
		}
	},[])

	const navigate = useNavigate();
	const redirectToMainPage = () => { 
		navigate('/'); 
	}

	return (
	<>
		<nav className="stctff_navbar">
			<h1 className="stctff_logo_text" onClick={ redirectToMainPage }>ST --//-- CTF --/- F</h1>
		</nav>
		<section id="error404page_section">
			<div id="error404page_title_second">
			<div className="stctff_logo_image error404page_second_logo"></div>
			<h1>ERROR 404</h1>
			<span></span>
			</div>
			
			<p>There is no such page.</p>
			<p>Try to go to the main page.</p>
			<button type="button" id="error404page_button_gomain" onClick={ redirectToMainPage }>Go to Main page</button>
		</section>
	</>
	);
}

export default Error404;

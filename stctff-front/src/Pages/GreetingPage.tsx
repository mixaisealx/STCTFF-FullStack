import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './GreetingPage.css';

function GreetingPage() {
	useEffect(() => {
	document.body.classList.add("greetingpage_body_class");
	document.getElementById("root")!.classList.add('greetingpage_root_class');
	return () => {
	  document.body.classList.remove("greetingpage_body_class");
	  document.getElementById("root")!.classList.remove('greetingpage_root_class');
	}
	},[])

	const navigate = useNavigate();
	const redirectToAccountPage = () => { 
	navigate('/account');
	}

	return (
	<div id="greetingpage_container">
	    <nav className="stctff_navbar">
	        <h1 className="stctff_logo_text">ST --//-- CTF --/- F</h1>
	        <button type="button" className="stctff_navbar_account_button" onClick={ redirectToAccountPage }>Login</button>
	    </nav>
	    <section id="greetingpage_section">
	        <div id="greetingpage_title_second">
	            <div className="stctff_logo_image greetingpage_second_logo"></div>
	            <h1>What is That?</h1>
	        </div>
	        
	        <p>STCTFF is just a website with one CTF joy-like task to solve. Enjoy!</p>
	        <p>This website was created as a demonstration of full stack competence.</p>
	        <p>Actually, here I would like to tell you a little bit about why I decided to make a website of this kind, but the layout size is too small to accommodate these words.</p>
	        
	        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam fermentum nisl in ligula luctus, ac vulputate dui facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam eleifend ornare sem eu rutrum. Suspendisse iaculis ullamcorper ex, vitae hendrerit erat mollis vel. Vivamus posuere nisl at turpis rutrum, a sodales arcu lobortis. Duis quis tristique justo, vitae venenatis lectus. Nullam ante massa, auctor a elit sit amet, tristique varius sem. Sed congue lacus at malesuada luctus. Fusce eu placerat augue. Vivamus sed scelerisque massa, a pellentesque ipsum.</p>                
	        <p>Morbi nec dapibus lacus. In hac habitasse platea dictumst. Fusce facilisis euismod aliquam. Nulla porttitor risus ac arcu mattis, et cursus nibh finibus. Donec ut convallis justo, ut bibendum ante. Phasellus rutrum interdum volutpat. Duis vehicula, erat non dignissim varius, justo tellus scelerisque ipsum, ac eleifend massa nulla et mi. Suspendisse ullamcorper, ipsum ac vestibulum lobortis, ex libero hendrerit elit, elementum dictum lectus ex sed enim. Suspendisse potenti. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Duis euismod porttitor ipsum, non pretium diam finibus nec. Sed at mollis ante. Maecenas vel dolor et turpis sagittis tempor sit amet nec urna. Aenean interdum pretium est eu tincidunt. Donec vitae felis ut eros dapibus ullamcorper. Nullam pellentesque ligula a metus sodales sollicitudin.</p>                
	        <p>Curabitur et sem et nulla fringilla consequat. Fusce venenatis ligula et velit sodales, vitae sollicitudin magna euismod. Aliquam eget lorem eu metus tincidunt malesuada quis sit amet augue. Sed dapibus aliquam tortor eu dapibus. Suspendisse ac tempor neque, faucibus porttitor libero. Nulla facilisi. Vivamus a ex id enim sodales viverra in non eros. Aliquam pretium metus et dolor eleifend tristique. Nullam hendrerit cursus mi, eget pharetra orci laoreet ut. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aliquam laoreet tempus nulla, non posuere odio ultricies ac. Donec feugiat convallis sem vel commodo.</p>
	        <p>Nam molestie lobortis tempus. Integer in pellentesque sem. Integer egestas sapien quis augue facilisis congue. Etiam viverra enim eu tellus convallis, nec interdum diam pretium. Mauris eleifend velit a enim semper vestibulum. Maecenas at varius odio, id suscipit arcu. Phasellus lectus augue, pellentesque quis sem a, pellentesque fringilla nisi. Vivamus scelerisque mi quis elit iaculis, vitae rutrum orci finibus. Nulla tristique dapibus tortor, eu molestie mauris viverra nec. Nullam placerat tellus risus, et rutrum quam luctus ut. Sed auctor libero eu turpis tempor, at egestas lectus tempus.</p>                

	    </section>
	    <footer className="stctff_footer">
	        <div className="stctff_logo_image"></div>
	        <div className="stctff_footer_credits">Development and design by mixaisealx (Mikhael)</div>
	    </footer>
	</div>
	);
}

export default GreetingPage;

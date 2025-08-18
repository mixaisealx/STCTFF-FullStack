import CryptoJS from 'crypto-js';

const SERVER_URL:string = `http://${window.location.hostname}/api/v1`;

async function sendGETrequestJSON(URL:string, headers:Record<string,string>) {
	let response;
	headers['Content-Type'] = 'application/json';
	try {
	    const options = {
	        method: "GET",
	        headers: headers,
	    };
	    response = await fetch(URL, options);
	    if (!response.ok) {
	        throw new Error();
	    }
		return await response.json();
	} catch {
	    console.error('Error:', response);
	}
}

async function sendPOSTrequestJSON(URL:string, headers:Record<string,string>, JSONbody:Object) {
	let response;
	headers['Content-Type'] = 'application/json';
	try {
	    const options = {
	        method: "POST",
	        headers: headers,
	        body: JSON.stringify(JSONbody)
	    };
	    response = await fetch(URL, options);
	    if (!response.ok) {
	        throw new Error();
	    }
	    return await response.json();
	} catch {
	    console.error('Error:', response);
	}
}

async function api_doRegister(username:string, password:string):Promise<any> {
	let password_hash = CryptoJS.SHA1(password).toString(CryptoJS.enc.Base64)
	return await sendPOSTrequestJSON(`${SERVER_URL}/register/`, {}, 
		{
			"username":username, 
			"password_hash":password_hash
		});
}

async function api_doLogin(username:string, password:string):Promise<any> {
	let password_hash = CryptoJS.SHA1(password).toString(CryptoJS.enc.Base64)
	return await sendPOSTrequestJSON(`${SERVER_URL}/login/`, {}, 
		{
			"username":username, 
			"password_hash":password_hash
		});
}

async function api_doLogout(token:string):Promise<void> {
	return await sendGETrequestJSON(`${SERVER_URL}/logout/`, {"Authorization": "Bearer " + token});
}

async function api_doProlongate(token:string):Promise<any> {
	return await sendGETrequestJSON(`${SERVER_URL}/prolongate/`, {"Authorization": "Bearer " + token});
}

async function api_doRemove(token:string):Promise<any> {
	return await sendGETrequestJSON(`${SERVER_URL}/remove/`, {"Authorization": "Bearer " + token});
}

async function api_getTask(token:string):Promise<any> {
	return await sendGETrequestJSON(`${SERVER_URL}/task/`, {"Authorization": "Bearer " + token});
}

async function api_submitSolution(token:string, solution:string):Promise<any> {
	return await sendPOSTrequestJSON(`${SERVER_URL}/submit/`, {"Authorization": "Bearer " + token}, 
		{
			"solution":solution
		});
}

export { api_doLogin, api_doRegister, api_doLogout, api_doProlongate, api_doRemove, api_getTask, api_submitSolution }

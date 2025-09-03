/*
document.addEventListener('DOMContentLoaded',()=>{
	chrome.storage.local.get(['researchNotes'], function(result){
		if(result.researchNotes){
			document.getElementById('notes').value =result.researchNotes;
		}
	});
	document.getElementById('summarizeBtn').addEventListener('click', summarizeText);
	document.getElementById('saveNotesBtn').addEventListener('click', saveNotes);
});

async function summarizeText(){
	 try{
		const [tab] =await chrome.tab.query({active:true, currentWindow: true})
		const [{result}]= await chrome.scripting.exexuteScript({
			target: {tabId: tab.id},
			function: ()=> window.getSelection().toString()
		});
		if(!result){
			showResult('please select some test first');
			return;
		}
		
		const response= await fetch('http://localhost:8080/api/research/process',{
			method: 'POST',
			headers: {'Content-Type': 'application/json'},
			body: JSON.stringify({content: result, operation: 'summarize'})
		});
		if(!response.ok){
			throw new Error(`API Error: ${response.status}`);
		}
		const text= await response.text;
		showResult(text.replace(/\n/g,`<br>`));
	 }
	 catch(error){
		showResult('Error : ' + error.message);
	 }
	 
}

 async function saveNotes(){
	const notes=document.getElementById('notes').value;
	chrome.storage.local.set({'researchNotes': notes},function(){
		alert('Notes saved successfully');
	})
}

 function showResult(content){
	document.getElementById('result').innerHTML = `<div class="result-item"><div class="result-content">${content}</div></div>`
}
*/
document.addEventListener('DOMContentLoaded', () => {
    // Load saved notes from local storage when the page loads
    chrome.storage.local.get(['researchNotes'], function(result) {
        if (result.researchNotes) {
            document.getElementById('notes').value = result.researchNotes;
        }
    });

    // Add event listeners to the buttons
    document.getElementById('summarizeBtn').addEventListener('click', summarizeText);
    document.getElementById('saveNotesBtn').addEventListener('click', saveNotes);
});

async function summarizeText() {
    try {
        // Corrected API: chrome.tabs.query
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        // Corrected API: chrome.scripting.executeScript
        const injectionResult = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: () => window.getSelection().toString()
        });

        // The result of executeScript is an array, we get the first item
        const result = injectionResult[0].result;
        if (!result) {
            showResult('Please select some text first.');
            return;
        }
        
        const response = await fetch('http://localhost:8080/api/research/process', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content: result, operation: 'summarize' })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        // Corrected method call: response.text()
        const text = await response.text();
        showResult(text.replace(/\n/g, '<br>'));
    } catch (error) {
        showResult(`Error: ${error.message}`);
    }
}

async function saveNotes() {
    const notes = document.getElementById('notes').value;
    try {
        // Using the promise-based storage API
        await chrome.storage.local.set({ 'researchNotes': notes });
        alert('Notes saved successfully!');
    } catch (error) {
        alert('Failed to save notes: ' + error.message);
    }
}

function showResult(content) {
    document.getElementById('result').innerHTML = `<div class="result-item"><div class="result-content">${content}</div></div>`;
}
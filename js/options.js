window.addEventListener("load", function(event){
	optstart();
});

function optstart(){
	// sound
	if(localStorage.sound == "1" || localStorage.getItem("sound") == null ){
		document.getElementById("sound-setting-text").innerHTML = "Sound is ON";
		document.getElementById("sound-toggle-btn").setAttribute('class','toggle-btn toggle-btn-checked');
		
		if(localStorage.getItem("sound") == null){
			localStorage.sound = "1";
		}
	}
	else{
		document.getElementById("sound-setting-text").innerHTML = "Sound is OFF";
		document.getElementById("sound-toggle-btn").setAttribute('class','toggle-btn');
	}

	// space mode
	if(localStorage.spacemode == "0" || localStorage.getItem("spacemode") == null ){
		document.getElementById("space-setting-text").innerHTML = "Space Mode is OFF";
		document.getElementById("space-toggle-btn").setAttribute('class','toggle-btn');
		
		if(localStorage.getItem("spacemode") == null){
			localStorage.spacemode = "0";
		}
	}
	else{
		document.getElementById("space-setting-text").innerHTML = "Space Mode is ON";
		document.getElementById("space-toggle-btn").setAttribute('class','toggle-btn toggle-btn-checked');
	}
	
	//====================================================================================

	// sound control
	document.getElementById("sound-setting").addEventListener("click", function(){
		if(localStorage.sound == "1"){
			localStorage.sound = "0";
			document.getElementById("sound-setting-text").innerHTML = "Sound is OFF";
			document.getElementById("sound-toggle-btn").setAttribute('class','toggle-btn');
		}
		else{
			localStorage.sound = "1";
			document.getElementById("sound-setting-text").innerHTML = "Sound is ON";
			document.getElementById("sound-toggle-btn").setAttribute('class','toggle-btn toggle-btn-checked');
		}
	});

	// space mode control
	document.getElementById("space-setting").addEventListener("click", function(){
		if(localStorage.spacemode == "1"){
			localStorage.spacemode = "0";
			document.getElementById("space-setting-text").innerHTML = "Space Mode is OFF";
			document.getElementById("space-toggle-btn").setAttribute('class','toggle-btn');
		}
		else{
			localStorage.spacemode = "1";
			document.getElementById("space-setting-text").innerHTML = "Space Mode is ON";
			document.getElementById("space-toggle-btn").setAttribute('class','toggle-btn toggle-btn-checked');
		}
	});
}
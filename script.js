function greetings (name){
   let utterance = new SpeechSynthesisUtterance(`Welcome ${name} Sir`);
speechSynthesis.speak(utterance);
    
    
}
greetings("Bijoy Saha")
greetings("Bela Saha")
greetings("Ajoy Saha")



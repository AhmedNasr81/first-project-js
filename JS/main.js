var pepole = [
  {
    text: "You miss 100% of the shots you don't take.",
    name: "--Wayne Gretzy"
  },
  {
    text: "It's not what happens to you, but how you react to it that matters.",
    name: "--Epictetus"
  },
  {
    text: "Do not take life too seriously. You will not get out alive.",
    name: "--Elbert Hubbard"
  },
  {
    text: "The best revenge is massive success.",
    name: "--Frank Sinatra"
  },
  {
    text: "Resentment is like drinking poison and waiting for your enemies to die.",
    name: "--Nelson Mandela"
  }
];

var lastIndex = -1; 

function addP() {
  var index = Math.floor(Math.random() * pepole.length);

  if (index === lastIndex) {
    index = index + 1;
  }

  if (index >= pepole.length) {
    index = 0;
  }

  lastIndex = index;

  document.getElementById("par").innerHTML = pepole[index].text;
  document.getElementById("pa").innerHTML = pepole[index].name;
}


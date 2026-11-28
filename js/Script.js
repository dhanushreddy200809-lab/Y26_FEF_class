let name = "HUTHESH";
const age = "20";

document.getElementById("Student name").textContent=
      "Name:" +name;
      
document.getElementById("Student Age").textContent=
      "Age"= +age;

document.getElementById("result").innerHTML=
   "Name:" +name + "<br>Age" +age;


document.write("Name:" + name + "<br>");
document.write("Age:" + age);


function greet(){
    alert("Hello Student");
}

//greet();
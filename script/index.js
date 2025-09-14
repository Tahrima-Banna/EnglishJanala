const loadLesson =()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=>res.json())
    .then((json)=>displayLesson(json.data));
}

const removeActive=()=>{
  const lessonButton = document.querySelectorAll('.lesson-btn');
  lessonButton.forEach((btn)=>btn.classList.remove("active"));  
}
const loadLevelWord =(id)=>{
  manageSpinner(true);
  
  const url =`https://openapi.programming-hero.com/api/level/${id}`
  fetch(url)
  .then((res)=>res.json())
  .then((data)=>{
    removeActive();
    const clickbtn = document.getElementById(`lesson-btn-${id}`)
    clickbtn.classList.add('active');
    displayLevelWord(data.data)
  });

}

const manageSpinner=(status)=>{
  if(status==true){
    document.getElementById('spinner').classList.remove('hidden')
    document.getElementById('word-container').classList.add('hidden')
  }else{
    document.getElementById('word-container').classList.remove('hidden')
    document.getElementById('spinner').classList.add('hidden')
  }
}

 const displayLevelWord = (words)=>{
   const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML="";

    if(words.length==0){
       wordContainer.innerHTML=`<div class="text-center col-span-full py-10 space-y-6 font-bangla">
       <i class="fa-solid fa-triangle-exclamation text-8xl text-gray-500"></i>
       <p class="text-gray-400 font-medium text-xl">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
       <h2 class="text-3xl font-bold">নেক্সট Lesson এ যান</h2>
       </div>`;
      return;
    }
    words.forEach(word => {
       const card = document.createElement('div');
       card.innerHTML=` 
        <div class="bg-white text-center rounded-lg py-10 px-5 shadow-sm">
         <h2 class="text-2xl font-bold">${word.word ? word:"word not found"}</h2>
         <p class="font-semibold">Meaning /Pronounciation</p>
         <div class="text-2xl font-bold font-bangla">"${word.meaning?word.meaning:"meaning not find"} / ${word.pronunciation?word.pronunciation:"pronunciation not found"}"</div>
         <div class="flex justify-between">
         <button onclick="loadWordDetail(${word.id})" class="btn bg-sky-50 hover:bg-sky-300"> <i class="fa-solid fa-info"></i></button>
          <button class="btn bg-sky-50 hover:bg-sky-300"><i class="fa-solid fa-volume-high"></i></button>
          
         </div>
       </div>
       `
       wordContainer.append(card);
    });
    manageSpinner(false);
 }
const displayLesson =(lessons)=>{
  const levelContainer = document.getElementById("level-container");
 levelContainer.innerHTML="";
  for(let lesson of lessons){

    //console.log(lesson);
     const btnDiv = document.createElement("div");
     btnDiv.innerHTML=`<button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord('${lesson.level_no}')" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i>lesson-${lesson.level_no}</button>
      
     `;
     levelContainer.append(btnDiv);

  }
}

loadLesson()
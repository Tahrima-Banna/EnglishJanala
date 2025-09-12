const loadLesson =()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=>res.json())
    .then((json)=>displayLesson(json.data));
}

const loadLevelWord =(id)=>{
  
  const url =`https://openapi.programming-hero.com/api/level/${id}`
  fetch(url)
  .then((res)=>res.json())
  .then((data)=>displayLevelWord(data.data));

}

 const displayLevelWord = (words)=>{
   const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML="";
    words.forEach(word => {
       const card = document.createElement('div');
       card.innerHTML=` 
        <div class="bg-white text-center rounded-lg py-10 px-5 shadow-sm">
         <h2 class="text-2xl font-bold">${word.word}</h2>
         <p class="font-semibold">Meaning /Pronounciation</p>
         <div class="text-2xl font-bold font-bangla">"${word.meaning} / ${word.pronunciation}"</div>
         <div class="flex justify-between">
         <button class="btn bg-sky-50 hover:bg-sky-300"> <i class="fa-solid fa-info"></i></button>
          <button class="btn bg-sky-50 hover:bg-sky-300"><i class="fa-solid fa-volume-high"></i></button>
          
         </div>
       </div>
       `
       wordContainer.append(card);
    });
 }
const displayLesson =(lessons)=>{
  const levelContainer = document.getElementById("level-container");
 levelContainer.innerHTML="";
  for(let lesson of lessons){

    //console.log(lesson);
     const btnDiv = document.createElement("div");
     btnDiv.innerHTML=`<button onclick="loadLevelWord('${lesson.level_no}')" class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i>lesson-${lesson.level_no}</button>
      
     `;
     levelContainer.append(btnDiv);

  }
}

loadLesson()
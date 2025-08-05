

//  show loader function hide kora
const showLoader=()=>{
    document.getElementById("loader").classList.remove('hidden');
    document.getElementById('card-container').classList.add('hidden')
}
//  hide loader function hide kora
const hideLoader=()=>{
    document.getElementById("card-container").classList.remove('hidden');
    document.getElementById('loader').classList.add('hidden')
}


// show and hide default display function
const showLoading=()=>{
    document.getElementById("lesson-btn-container").classList.remove('hidden');
    document.getElementById('default-card').classList.add('hidden')
}

// add and remove btn color
const btnColor = () => {
    const colorBtn = document.getElementsByClassName('active')
    for(let btnC of colorBtn){
        btnC.classList.remove("active")
    }
}


/* Modal button part*/ 
const infoClickBtn = (id) => {

    const url = `https://openapi.programming-hero.com/api/word/${id}`

    fetch(url)
    .then(respon => respon.json())
    .then(data=>{
        displayModalBtn(data.data)
        Synonyms(data.data.synonyms)
    })
}


/* synonym part*/ 
const Synonyms = (syno) => {
    console.log(syno);

    // get parent div
    const synonymParent = document.getElementById("synonym-container");

    // loop in array object
    for(let syn of syno){
        console.log(syn.length)

        const SynonymDiv = document.createElement("div");

        if(syn.length == 0){
            console.log("syn is zero")
        }

        SynonymDiv.innerHTML = `
            <div class="px-3 py-2 rounded-md mr-1 bg-[#D7E4EF] text-center">
                <p class="text-xs">${syn}</p>
            </div>
        `
        
        synonymParent.appendChild(SynonymDiv)
    }


}


const displayModalBtn = (infoBtn) =>{
    console.log(infoBtn)

    // create parents div
   
    document.getElementById('card_modal_details').showModal()

    const modalParentDiv = document.getElementById('modal-div-details')

    
    modalParentDiv.innerHTML=`

                  <!-- info details div -->
                  <div class="border border-[#18181B10] rounded-md p-5">
                      <!-- header div -->
                      <div class="mb-9">
                          <h1 class="font-semibold text-4xl text-[#000000]">${infoBtn.word}(<i class="fa-solid fa-microphone-lines"></i>:${infoBtn.pronunciation})</h1>
                      </div>
                      <!-- meaning div -->
                       <div class="mb-8">
                          <h3 class="font-semibold text-xl text-[#000000]">Meaning</h3>
                          <h3 class="font-medium text-xl text-[#00000080]">${infoBtn.meaning ? infoBtn.meaning : `অর্থ পাওয়া যায়নি`}</h3>
                       </div>
                      <!-- example div -->
                       <div class="mb-8">
                          <p class="font-semibold text-xl text[#000000]">Example</p>
                          <p class="text-xl text-[#00000070]">${infoBtn.sentence}</p>
                       </div>
                      <!-- synonym div -->
                       <div>
                          <h3 class="pb-2 font-medium text-xl text-[#000000]">সমার্থক শব্দ গুলো</h3>
                            <div id="synonym-container" class="flex">

                            </div>
                        </div>
                  </div>
                    
    
    `


}



/* Lesson Button Part Fetch*/ 

const loadBtn = () => {
    
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(response => response.json())
    .then(data => {
        displayBtn(data.data)
    })
}



const displayBtn = (batton) => {


    /* je container div e rakhbo */ 
    const btnContainer =document.getElementById('btn-container');

    /* Array of object er upor loop calano */
    for(let baton of batton){
        
        /* create element div*/
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        <button id="btn-${baton.level_no}" onclick="lessonCard('${baton.level_no}')" class="border border-2 border-blue-800 rounded-md px-5 py-3 text-blue-800 text-xl hover:bg-blue-800 hover:text-white"><i class="fa-solid fa-book-open"></i>  Lesson-${baton.level_no}</button>

        ` 
        /* Append child*/ 
        btnContainer.appendChild(btnDiv);
        

    } 

    
}

loadBtn()



// lesson button funtion

const lessonCard = (id) => {
    showLoader()

    console.log(id)
    const url = `https://openapi.programming-hero.com/api/level/${id}`

    fetch(url)
    .then( res => res.json())
    .then(data => {
        btnColor()

        const clickedBtn = document.getElementById(`btn-${id}`)
        clickedBtn.classList.add("active")
        console.log(clickedBtn)

        displayLessonCard(data.data)
    })
}

const displayLessonCard = (CardBox) =>{
   
    
    showLoading()

    // get the container div
    let lessonBtnContainer = document.getElementById("lesson-btn-container");

    lessonBtnContainer.innerHTML = "";

    if (CardBox.length == 0){
        lessonBtnContainer.innerHTML = `
            <div id="Empty-Alert-part" class="text-center col-span-3 py-16">
                    <div class="flex justify-center mb-3">
                        <img src="assets/alert-error.png" alt="">
                    </div>
                    <div class="mb-3">
                        <p class="text-xs text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                    </div>
                    <div>
                        <h2 class="font-medium text-3xl text-[#292524]">নেক্সট Lesson এ যান|</h2>
                    </div>
                 </div>   


        `;

        hideLoader()

        return;

    }


    /* Array of object er upor loop calano */
    for(let cards of CardBox){
        
        /* create element div*/
        const lessBtnDiv = document.createElement("div")
        lessBtnDiv.innerHTML = `
        
            <div id="lessBtn-${cards.id}" class="bg-white m-7 rounded-md p-10">
                        
                <div class="border border-[#18181B10] p-5">
                     <div class="inter-bangla text-center m-8">
                        <h3 class="font-bold text-2xl text-[#000000] mb-4">${cards.word}</h3>
                        <h4 class="font-medium text-sm text-[#000000] mb-4">Meaning/Pronounciation</h4>
                        <h3 class="hind-siliguri-regular font-semibold text-base text-[#18181B80] mb-4">"${cards.meaning ? cards.meaning : `অর্থ নেই`}/${cards.pronunciation}"</h3>
                    </div>
                         
                    <div class="flex justify-between">
                  
                        <div onclick="infoClickBtn('${cards.id}')"><i class="fa-solid fa-circle-info bg-[#18181B10] p-5 rounded-md"></i></div>
                    
                        <div><i class="fa-solid fa-volume-high bg-[#18181B10] p-5 rounded-md"></i></div>
                    </div>
                </div>
            </div>
        
        `

        // Append child
        lessonBtnContainer.appendChild(lessBtnDiv);

        hideLoader()

    }


}

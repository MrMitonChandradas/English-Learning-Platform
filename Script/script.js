const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all") // promise of response
    .then((response) => response.json()) // promise of json data
    .then((json) => displayLessons(json.data));
};
const loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((json) => displayWord(json.data));
};

const displayWord = (words) => {
  // 1 get the container and empty
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";
  //   {
  //     "id": 166,
  //     "level": 6,
  //     "word": "Recalcitrant",
  //     "meaning": null,
  //     "pronunciation": "রিক্যালসিট্রান্ট"
  // }
  // 2. get into every lessons
  words.forEach((word) => {
    console.log(word);
    //       3. create element and set innerHTML
    const wordDiv = document.createElement("div");
    wordDiv.innerHTML = `
   <div
        class="bg-white rounded-xl shadow-2xl text-center py-10 px-5 space-y-5"
      >
        <h2 class="font-bold text-xl">${word.word}</h2>
        <p class="font-semibold">Meaning/  Pronunciation </p>
        <div class="font-bangla text-2xl font-medium">"${word.meaning} /${word.pronunciation}"</div>
        <div class="flex justify-between items-center">
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
    `;
    wordContainer.append(wordDiv);
  });
};

const displayLessons = (lessons) => {
  // 1 get the container and empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  // 2. get into every lessons
  lessons.forEach((lesson) => {
    console.log(lesson);
    //       3. create element and set innerHTML
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
            <button onclick = "loadLevelWord(${lesson.level_no})" class = "btn btn-outline btn-primary">
                <img src="./assets/fa-book-open.png" alt="" /> Lesson -${lesson.level_no}
            </button>


    
    `;
    //       4. append into container

    levelContainer.append(btnDiv);
  });
};

loadLessons();

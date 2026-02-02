import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, ref, onValue, remove } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"

const appSettings = {
    databaseURL: "https://fir-rejig-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app = initializeApp(appSettings)
const database = getDatabase(app)
const newsStoriesInDB = ref(database, "newStories")
console.log(newsStoriesInDB);


const storiesEl = document.getElementById("stories")

onValue(newsStoriesInDB, function(snapshot) {
    let newsStoriesArray = Object.entries(snapshot.val())
    
    storiesEl.innerHTML = ""
    
    for (let i = 0; i < newsStoriesArray.length; i++) {
        let currentStory = newsStoriesArray[i]
        
        appendStoryToStoriesEl(currentStory)
    }
})

function appendStoryToStoriesEl(story) {
    let storyID = story[0]
    let storyTitle = story[1]
    
    let newEl = document.createElement("div")
    newEl.classList.add("story")
    newEl.textContent = storyTitle
    newEl.addEventListener("dblclick",  async function() {
        console.log(storyID);
        // let exactLocationOfStoryInDB = ref(database) root of db
        let exactLocationOfStoryInDB = ref(database, `newStories/${storyID}`)
        console.log("EXL", exactLocationOfStoryInDB);
        await remove(exactLocationOfStoryInDB)
        console.log("remove succ");
    })
    
    storiesEl.append(newEl)
}
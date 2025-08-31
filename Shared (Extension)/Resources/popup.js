// Fetch Sefaria data
const calendarsResponse = await fetch("https://www.sefaria.org/api/calendars");
const calendars = await calendarsResponse.json();

// Remove all menu skeletons
const menuDiv = document.querySelector("#menu");
while (menuDiv.firstChild) {
    menuDiv.removeChild(menuDiv.firstChild);
}

for (let calendar of calendars.calendar_items) {
    const calendarButton = document.createElement("button");
    calendarButton.innerText = calendar.title.en;
    calendarButton.addEventListener("click", () => showCalendar(calendar));
    menuDiv.appendChild(calendarButton);
}

const fetchCalendarText = async calendar => {
    const textResponse = await fetch(`https://www.sefaria.org/api/v3/texts/${calendar.ref}?version=hebrew&version=english&return_format=default`);

    return await textResponse.json();
}

const showCalendar = async calendar => {
    showCalendarLoading();

    const textContainer = document.querySelector("#text");
    const text = await fetchCalendarText(calendar);
    
    const hebrewText = text.versions.find(t => t.language === "he");
    const englishText = text.versions.find(t => t.language === "en");
    const verseCount = hebrewText.text.length;
    
    textContainer.innerHTML = "";
    
    const textTitle = document.createElement("h1");
    textTitle.innerText = text.title;
    textTitle.classList.add("title");
    textContainer.appendChild(textTitle);
    
    for (let i = 0; i < verseCount; i++) {
        const verseContainer = document.createElement("div");
        
        const paragraphHebrew = document.createElement("p");
        paragraphHebrew.innerHTML = hebrewText.text[i];
        paragraphHebrew.classList.add("hebrew");
        verseContainer.appendChild(paragraphHebrew);
        
        const paragraphEnglish = document.createElement("p");
        paragraphEnglish.innerHTML = englishText.text[i];
        paragraphEnglish.classList.add("english");
        verseContainer.appendChild(paragraphEnglish);
        
        textContainer.appendChild(verseContainer);
    }
    
    activateTab(calendar);
}

const showCalendarLoading = () => {
    const textContainer = document.querySelector("#text");
    textContainer.innerText = "Loading...";
}

const activateTab = calendar => {
    const tabs = document.querySelectorAll("#menu button");
    
    for (let tab of tabs) {
        tab.classList.remove("active");
        if (tab.innerText === calendar.title.en) {
            tab.classList.add("active");
        }
    }
}

// Initial calendar
showCalendar(calendars.calendar_items.find(calendar => calendar.title.en === "Parashat Hashavua"))

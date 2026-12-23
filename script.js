// SLIDE DATA

const slides = [

    {
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1400",
        title: "Cinque Terre, Italy",
        description: "იტალიის ფერადი სანაპირო სოფლები, რომლებიც ხმელთაშუა ზღვის ულამაზეს ხედებს გვთავაზობს."
    },

    {
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400",
        title: "Nature Escape",
        description: "ბუნების სიმშვიდე, მთები და უსასრულო ჰორიზონტი. ადგილი, სადაც ყოველდღიურობას ივიწყებ."
    },

    {
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1400",
        title: "Santorini, Greece",
        description: "საბერძნეთის ცნობილი თეთრი სახლები, ლურჯი გუმბათები და ეგეოსის ზღვის საოცარი ხედები."
    },

    {
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1400",
        title: "New York, USA",
        description: "ქალაქი, რომელსაც არასდროს სძინავს. ნიუ-იორკის ქუჩები, ცათამბჯენები და ურბანული ენერგია."
    },

    {
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1400",
        title: "Ocean Dreams",
        description: "უსასრულო ლურჯი ოკეანე, ტალღების ხმა და ბუნების განსაკუთრებული სილამაზე."
    },

    {
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400",
        title: "The Mountains",
        description: "მაღალი მთები, თოვლიანი მწვერვალები და ბუნების სიდიადე, რომელიც ადამიანს აოცებს."
    },

    {
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400",
        title: "Under the Stars",
        description: "ვარსკვლავებით მოჭედილი ცა და მთების სილუეტები ქმნის დაუვიწყარ ღამის პეიზაჟს."
    },

    {
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400",
        title: "Swiss Landscape",
        description: "შვეიცარიის ალპების ტბები, მწვანე მინდვრები და ზღაპრული ბუნება."
    },

    {
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400",
        title: "Mountain Nights",
        description: "მთების სიჩუმე და ვარსკვლავებით განათებული ცა განსაკუთრებულ ატმოსფეროს ქმნის."
    },

    {
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1400",
        title: "Into the Wild",
        description: "აღმოაჩინე ველური ბუნება, ულამაზესი ტბები და ადგილები, რომლებიც მოგზაურობის სურვილს აღვიძებს."
    }

];


// GENERATE SLIDES

const slideList = document.getElementById("slide-list");

slides.forEach((slide, index) => {

    const li = document.createElement("li");

    li.classList.add("splide__slide");

    // Create image
    const image = document.createElement("img");

    image.src = slide.image;
    image.alt = slide.title;

    // Create content container
    const content = document.createElement("div");

    content.classList.add("slide-content");

    // Create slide number
    const number = document.createElement("div");

    number.classList.add("slide-number");

    number.textContent =
        `DESTINATION 0${index + 1}`;

    // Create title
    const title = document.createElement("h2");

    title.textContent = slide.title;

    // Create description
    const description = document.createElement("p");

    description.textContent = slide.description;

    // Add elements to content
    content.appendChild(number);
    content.appendChild(title);
    content.appendChild(description);

    // Add everything to slide
    li.appendChild(image);
    li.appendChild(content);

    slideList.appendChild(li);

});


// INITIALIZE SPLIDE

document.addEventListener("DOMContentLoaded", function () {

    new Splide("#gallery", {

        type: "loop",

        perPage: 1,

        perMove: 1,

        autoplay: true,

        interval: 4500,

        pauseOnHover: true,

        pauseOnFocus: true,

        arrows: true,

        pagination: true,

        speed: 1000,

        keyboard: "global",

        drag: true,

        rewind: false

    }).mount();

});
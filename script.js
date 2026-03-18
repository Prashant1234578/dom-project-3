let users = [{
        fullName: "Rahul Sharma",
        image: "https://randomuser.me/api/portraits/men/1.jpg",
        profession: "Software Engineer",
        description: "Passionate about coding and building scalable web applications.",
        age: 25
    },
    {
        fullName: "Priya Verma",
        image: "https://randomuser.me/api/portraits/women/2.jpg",
        profession: "UI/UX Designer",
        description: "Loves creating user-friendly and beautiful designs.",
        age: 23
    },
    {
        fullName: "Amit Kumar",
        image: "https://randomuser.me/api/portraits/men/3.jpg",
        profession: "Data Analyst",
        description: "Enjoys working with data and finding meaningful insights.",
        age: 27
    },
    {
        fullName: "Neha Singh",
        image: "https://randomuser.me/api/portraits/women/4.jpg",
        profession: "Digital Marketer",
        description: "Expert in social media strategies and branding.",
        age: 24
    },
    {
        fullName: "Arjun Patel",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
        profession: "Mobile App Developer",
        description: "Builds high-performance Android and iOS apps.",
        age: 26
    }
];
var sum = ``
users.forEach(function(ele) {
    sum = sum + ` <div id="card">

            <img src=${ele.image} alt="">
            <h3>${ele.fullName}</h3>
            <h4>${ele.profession}</h4>
            <p>${ele.description}</p>
        </div>`
})
console.groupCollapsed(sum);
var main = document.querySelector('main');
main.innerHTML = sum;
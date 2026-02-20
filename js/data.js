const DATA = {
    jobs: [
        {
            id: 1,
            title: "Frontend Developer",
            company: "TechNova Solutions",
            location: "Remote",
            salary: "$80k - $120k",
            type: "Full-time",
            tags: ["React", "CSS3", "JavaScript"],
            posted: "2 days ago"
        },
        {
            id: 2,
            title: "Backend Engineer",
            company: "DataStream Systems",
            location: "Bangalore, India",
            salary: "₹18L - ₹25L",
            type: "Full-time",
            tags: ["Node.js", "MongoDB", "AWS"],
            posted: "1 day ago"
        },
        {
            id: 3,
            title: "UI/UX Designer",
            company: "CreativeFlow",
            location: "San Francisco, CA",
            salary: "$90k - $130k",
            type: "Contract",
            tags: ["Figma", "Design Systems"],
            posted: "5 hours ago"
        }
    ],
    prep: [
        {
            id: "aptitude",
            title: "Aptitude",
            icon: "calculator",
            topics: ["Quantitative", "Logical Reasoning", "Verbal Ability"],
            status: "40% Completed"
        },
        {
            id: "dsa",
            title: "DSA Mastery",
            icon: "code",
            topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "DP"],
            status: "15% Completed"
        },
        {
            id: "technical",
            title: "Technical",
            icon: "cpu",
            topics: ["OS", "DBMS", "Computer Networks", "OOPs"],
            status: "60% Completed"
        },
        {
            id: "hr",
            title: "HR Rounds",
            icon: "users",
            topics: ["Behavioral Questions", "Situation Handling", "Resume Tips"],
            status: "80% Completed"
        }
    ],
    companies: [
        {
            name: "Google",
            logo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png",
            process: "5 Rounds (Phone + 4 Onsite)",
            pattern: "Heavy emphasis on DSA and System Design",
            syllabus: ["Data Structures", "Algorithms", "Scale", "Googliness"]
        },
        {
            name: "Amazon",
            logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
            process: "OA + 4 Rounds",
            pattern: "Leadership Principles + DSA",
            syllabus: ["DSA", "System Design", "LP Questions"]
        }
    ],
    dsaSheet: [
        {
            topic: "Basics",
            problems: [
                { title: "Find Max in Array", difficulty: "Easy", link: "#" },
                { title: "Reverse String", difficulty: "Easy", link: "#" }
            ]
        },
        {
            topic: "Arrays",
            problems: [
                { title: "Two Sum", difficulty: "Easy", link: "#" },
                { title: "Best Time to Buy/Sell Stock", difficulty: "Medium", link: "#" },
                { title: "Trap Rain Water", difficulty: "Hard", link: "#" }
            ]
        }
    ]
};

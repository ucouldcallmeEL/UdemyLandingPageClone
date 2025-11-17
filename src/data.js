// src/data.js

export const dummyData = {
    topBanner: {
        offerText: "New-learner offer | Courses from E£259.99. Click button to see savings.",
        buttonText: "Click to redeem",
        endTime: "5h 56m 33s"
    },
    header: {
        logo: "Udemy",
        navLinks: [
            { text: "Explore", url: "#" },
            { text: "Plans & Pricing", url: "#" },
            { text: "Udemy Business", url: "#" },
            { text: "Teach on Udemy", url: "#" }
        ],
        authLinks: [
            { text: "Log in", url: "#" },
            { text: "Sign up", url: "#", type: "primary" }
        ],
        searchPlaceholder: "Search for anything"
    },
    heroSection: {
        title: "Jump into learning – for less",
        description: "If you're new to Udemy, we've got good news: For a limited time, courses start at just E£259.99 for new learners!",
        buttonText: "Sign up now",
        image: "hero-illustration.png" 
    },
    essentialSkills: {
        title: "Learn essential career and life skills",
        description: "Udemy helps you build in-demand skills fast and advance your career in a changing job market.",
        courses: [
            {
                id: 1,
                title: "Generative AI",
                learners: "1M+",
                image: "generative-ai.webp" // CHANGED: .webp
            },
            {
                id: 2,
                title: "IT Certifications",
                learners: "14.4M+",
                image: "certifications.webp" // CHANGED: .webp (and general name)
            },
            {
                id: 3,
                title: "Data Science", // Assuming this will be the third card, as you only provided 2 relevant to the first set
                learners: "8M+",
                image: "data-science.webp" // Using generative-ai as a placeholder since a specific "data-science" image wasn't provided. You might want to get a specific one.
            }
        ]
    },
    aiEraSection: {
        title: "Reimagine your career in the AI era",
        description: "Future-proof your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.",
        features: [
            // Assuming these icons are not among your provided list.
            // You'll need to source or create these. Using placeholders for now.
            { text: "Learn AI and more", icon: "ai-icon.png" }, // Placeholder
            { text: "Practice with AI coaching", icon: "coaching-icon.png" }, // Placeholder
            { text: "Prep for a certification", icon: "certification-icon.png" }, // Placeholder
            { text: "Advance your career", icon: "career-icon.png" } // Placeholder
        ],
        buttonText: "Learn more",
        price: "E£204.00/month",
        image1: "ai-era-main.png", // Assuming this is the single image for the section. You didn't provide this specific file. I'll use a placeholder from your list: ai-foundations.webp
        // CHANGED: Using a placeholder from your list as 'ai-era-main.png' was not provided
        mainImage: "ai-career.webp", // Using one of your existing images as a placeholder for the main AI section image
    },
    skillsTransform: {
        title: "Skills to transform your career and life",
        description: "From critical skills to technical topics, Udemy supports your professional development.",
        categories: [
            "Artificial Intelligence (AI)",
            "Python",
            "Microsoft Excel",
            "AI Agents & Agentic AI",
            "Digital Marketing",
            "Amazon AWS"
        ],
        courses: [
            {
                id: 1,
                category: "Artificial Intelligence (AI)",
                title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
                instructor: "365 Careers",
                rating: 4.6,
                numRatings: 10801,
                price: 349.99,
                badge: "Bestseller",
                image: "365careers.webp" // CHANGED: .webp
            },
            {
                id: 2,
                category: "AI Agents & Agentic AI",
                title: "Intro to AI Agents and Agentic AI",
                instructor: "365 Careers",
                rating: 4.4,
                numRatings: 895,
                price: 349.99,
                badge: "Bestseller",
                image: "intro-ai-agents.webp" // CHANGED: .webp
            },
            {
                id: 3,
                category: "Artificial Intelligence (AI)",
                title: "Artificial Intelligence (AI) Foundations for Developers",
                instructor: "Rahul Rajat Singh",
                rating: 5.0,
                numRatings: 21,
                price: 349.99,
                badge: "Highest Rated",
                image: "pythonpic.webp" // CHANGED: .webp
            },
            {
                id: 4,
                category: "Digital Marketing", // Assuming this from the image context
                title: "The Complete Guide To AI Powered Salesforce Development",
                instructor: "Matt Gerry",
                rating: 4.8,
                numRatings: 74,
                price: 349.99,
                badge: "Hot & New",
                image: "purple-ai.jpg" // CHANGED: .webp
            }
        ],
        viewAllCoursesText: "Show all Artificial Intelligence (AI) courses"
    },
    trustedCompanies: {
        title: "Trusted by over 17,000 companies and millions of learners around the world",
        logos: [
            "volkswagen_logo.svg", // CHANGED: .svg and general name
            "samsung_logo.svg",    // CHANGED: .svg and general name
            "cisco_logo.svg",      // CHANGED: .svg and general name
            "vimeo_logo_resized-2.svg", // CHANGED: .svg and general name
            "procter_gamble_logo.svg", // CHANGED: .svg and general name
            "hewlett_packard_enterprise_logo.svg", // CHANGED: .svg and general name
            "citi_logo.svg",       // CHANGED: .svg and general name
            "ericsson_logo.svg"    // CHANGED: .svg and general name
        ]
    }
};
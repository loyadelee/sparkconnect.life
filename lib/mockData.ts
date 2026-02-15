export const currentUser = {
    id: 'u1',
    name: 'Alex Rivera',
    username: '@arivera',
    dob: '1998-05-15', // Age 26
    location: {
        city: 'New York',
        country: 'USA'
    },
    bio: "Adventure seeker and coffee enthusiast. I love exploring new cities and finding the best hidden cafes. Looking for someone who enjoys spontaneous trips and deep conversations.",
    interests: ['Photography', 'Hiking', 'Cooking', 'Indie Music', 'Travel'],
    relationshipGoal: 'Long-term',
    completionPercentage: 85,
    images: [
        '/placeholder-user-1.jpg',
        '/placeholder-user-2.jpg',
        '/placeholder-user-3.jpg'
    ],
    isVerified: true,
    isVideoVerified: false,
    onlineStatus: 'online',
    stats: {
        matches: 124,
        likes: 582,
        views: 1205
    }
};

export const questionBank = [
    {
        id: 'q1',
        category: 'Icebreaker',
        question: "What's your ideal Sunday morning?",
        options: ["Hiking & Nature", "Brunch & Mimosas", "Sleeping In", "Gym & Workout"],
        myAnswer: "Hiking & Nature"
    },
    {
        id: 'q2',
        category: 'Deep Connection',
        question: "What is your biggest deal-breaker in a relationship?",
        options: ["Dishonesty", "Laziness", "Poor Hygiene", "Smoker"],
        myAnswer: "Dishonesty"
    },
    {
        id: 'q3',
        category: 'Fun',
        question: "If you could only eat one food for the rest of your life, what would it be?",
        options: ["Pizza", "Sushi", "Tacos", "Pasta"],
        myAnswer: "Sushi"
    }
];

export const navigationItems = [
    { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Matches', href: '/dashboard/matches', icon: 'Heart' },
    { label: 'Messages', href: '/dashboard/messages', icon: 'MessageCircle' },
    { label: 'Games', href: '/dashboard/games', icon: 'Gamepad2' },
    { label: 'Gifts', href: '/dashboard/gifts', icon: 'Gift' },
    { label: 'Settings', href: '/dashboard/settings', icon: 'Settings' },
];

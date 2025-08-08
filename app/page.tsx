'use client';

import { useState } from 'react';

export default function Page() {
    const [activeTab, setActiveTab] = useState('home');
    const [userLevel, setUserLevel] = useState(5);
    const [userXP, setUserXP] = useState(1250);
    const [dailyStreak, setDailyStreak] = useState(7);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const courses = [
        {
            id: 1,
            title: 'Programming Fundamentals',
            lessons: 24,
            duration: '8 hours',
            level: 'Beginner',
            progress: 65,
            thumbnail: '💻',
            description: 'Learn the basics of programming with C++ and problem-solving techniques.',
        },
        {
            id: 2,
            title: 'Database Management',
            lessons: 18,
            duration: '6 hours',
            level: 'Intermediate',
            progress: 30,
            thumbnail: '🗄️',
            description: 'Master SQL, database design, and management systems.',
        },
        { 
            id: 3, 
            title: 'Web Development', 
            lessons: 32, 
            duration: '12 hours', 
            level: 'Advanced',
            progress: 0,
            thumbnail: '🌐',
            description: 'Build modern websites with HTML, CSS, JavaScript, and frameworks.',
        },
        {
            id: 4,
            title: 'Computer Networks',
            lessons: 20,
            duration: '7 hours',
            level: 'Intermediate',
            progress: 45,
            thumbnail: '🔗',
            description: 'Understand networking concepts, protocols, and security.',
        },
    ];

    const videos = [
        {
            id: 1,
            title: 'Introduction to Programming',
            duration: '15:30',
            difficulty: 'Beginner',
            courseId: 1,
            completed: true,
            thumbnail: '💻',
        },
        {
            id: 2,
            title: 'Variables and Data Types',
            duration: '22:45',
            difficulty: 'Beginner',
            courseId: 1,
            completed: true,
            thumbnail: '📊',
        },
        {
            id: 3,
            title: 'Control Structures',
            duration: '28:15',
            difficulty: 'Beginner',
            courseId: 1,
            completed: false,
            thumbnail: '🔄',
        },
        {
            id: 4,
            title: 'Functions and Procedures',
            duration: '35:20',
            difficulty: 'Intermediate',
            courseId: 1,
            completed: false,
            thumbnail: '⚙️',
        },
    ];

    const instructors = [
        {
            id: 1,
            name: 'Dr. Rahman Ahmed',
            subject: 'Programming',
            experience: '10+ years',
            students: '5000+',
            rating: 4.9,
            bio: 'Expert in C++, Java, and algorithm design with extensive teaching experience.',
            avatar: '👨‍🏫',
        },
        {
            id: 2,
            name: 'Prof. Fatima Khan',
            subject: 'Database',
            experience: '8+ years',
            students: '3500+',
            rating: 4.8,
            bio: 'Database specialist with expertise in MySQL, Oracle, and data modeling.',
            avatar: '👩‍🏫',
        },
        {
            id: 3,
            name: 'Eng. Karim Hassan',
            subject: 'Networks',
            experience: '12+ years',
            students: '4200+',
            rating: 4.9,
            bio: 'Network engineer and cybersecurity expert with industry experience.',
            avatar: '👨‍💻',
        },
    ];

    const leaderboard = [
        { rank: 1, name: 'Aisha Rahman', xp: 2850, level: 8, avatar: '👩‍🎓' },
        { rank: 2, name: 'Fahim Ahmed', xp: 2650, level: 7, avatar: '👨‍🎓' },
        { rank: 3, name: 'Nadia Khan', xp: 2400, level: 7, avatar: '👩‍🎓' },
        { rank: 4, name: 'You', xp: userXP, level: userLevel, avatar: '🎯' },
        { rank: 5, name: 'Rafiq Hassan', xp: 1100, level: 4, avatar: '👨‍🎓' },
    ];

    const badges = [
        { name: 'Programming Ninja', icon: '🥷', earned: true },
        { name: 'Database Master', icon: '🗄️', earned: false },
        { name: 'Web Wizard', icon: '🧙‍♂️', earned: false },
        { name: 'Network Guardian', icon: '🛡️', earned: true },
        { name: 'Code Warrior', icon: '⚔️', earned: true },
        { name: 'Learning Streak', icon: '🔥', earned: true },
    ];

    const dailyChallenges = [
        { id: 1, title: 'Complete 2 Programming Videos', xp: 50, completed: true },
        { id: 2, title: 'Take Database Quiz', xp: 30, completed: false },
        { id: 3, title: 'Study for 30 minutes', xp: 25, completed: true },
    ];
=======

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Header */}
            <header className="bg-white shadow-lg sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        {/* Logo */}
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-yellow-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">📚</span>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-800">ICT Buddy</h1>
                                <p className="text-xs text-gray-500">Learning Made Simple & Fun</p>
                            </div>
                        </div>
=======

                        {/* Navigation */}
                        <nav className="hidden md:flex space-x-8">
                            <button
                                onClick={() => setActiveTab('home')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'home'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                🏠 Home
                            </button>
                            <button
                                onClick={() => setActiveTab('courses')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'courses'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                📚 Courses
                            </button>
                            <button
                                onClick={() => setActiveTab('videos')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'videos'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                🎥 Videos
                            </button>
                            <button
                                onClick={() => setActiveTab('leaderboard')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'leaderboard'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                🏆 Leaderboard
                            </button>
                            <button
                                onClick={() => setActiveTab('instructors')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'instructors'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                👨‍🏫 Instructors
                            </button>
                            <button
                                onClick={() => setActiveTab('donation')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'donation'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                💝 Support Us
                            </button>
                        </nav>
=======

                        {/* User Stats */}
                        <div className="flex items-center space-x-4">
                            <div className="hidden sm:flex items-center space-x-2 bg-yellow-50 px-3 py-1 rounded-full">
                                <span className="text-yellow-600">🔥</span>
                                <span className="text-sm font-medium text-yellow-700">{dailyStreak} day streak</span>
                            </div>
                            <div className="hidden sm:flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full">
                                <span className="text-blue-600">⭐</span>
                                <span className="text-sm font-medium text-blue-700">Level {userLevel}</span>
                            </div>
                            <button className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-yellow-600 transition-all transform hover:scale-105">
                                Start Learning
                            </button>
                        </div>
=======
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Home Tab */}
                {activeTab === 'home' && (
                    <div>
                        {/* Welcome Section */}
                        <section className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white rounded-2xl p-8 mb-8">
                            <div className="flex flex-col md:flex-row items-center justify-between">
                                <div className="mb-6 md:mb-0">
                                    <h2 className="text-2xl md:text-3xl font-bold mb-2">
                                        Welcome back! Ready to level up today? 🚀
                                    </h2>
                                    <p className="text-blue-100 mb-4">
                                        You're doing great! Keep up the momentum and reach your goals.
                                    </p>
                                    <div className="flex items-center space-x-6">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold">{userXP}</div>
                                            <div className="text-sm text-blue-100">Total XP</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold">Level {userLevel}</div>
                                            <div className="text-sm text-blue-100">Current Level</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold">{dailyStreak}</div>
                                            <div className="text-sm text-blue-100">Day Streak 🔥</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-6xl">🎯</div>
                            </div>
                            
                            {/* XP Progress Bar */}
                            <div className="mt-6">
                                <div className="flex justify-between text-sm mb-2">
                                    <span>Progress to Level {userLevel + 1}</span>
                                    <span>{userXP % 500}/500 XP</span>
                                </div>
                                <div className="w-full bg-blue-400 rounded-full h-3">
                                    <div 
                                        className="bg-yellow-400 h-3 rounded-full transition-all duration-500"
                                        style={{ width: `${(userXP % 500) / 5}%` }}
                                    ></div>
                                </div>
                            </div>
                        </section>

                        {/* Daily Challenges */}
                        <section className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">🎯 Daily Challenges</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {dailyChallenges.map((challenge) => (
                                    <div key={challenge.id} className={`bg-white rounded-xl shadow-lg p-4 border-l-4 ${challenge.completed ? 'border-green-500' : 'border-yellow-500'}`}>
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="font-semibold text-gray-800">{challenge.title}</h4>
                                            <span className={`text-2xl ${challenge.completed ? '✅' : '⏳'}`}></span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600">+{challenge.xp} XP</span>
                                            {challenge.completed && <span className="text-green-600 text-sm font-medium">Completed!</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Continue Learning */}
                        <section className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">📚 Continue Learning</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {courses.filter(course => course.progress > 0).map((course) => (
                                    <div key={course.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                                        <div className="flex items-center mb-4">
                                            <span className="text-3xl mr-3">{course.thumbnail}</span>
                                            <div className="flex-1">
                                                <h4 className="text-lg font-semibold text-gray-800">{course.title}</h4>
                                                <p className="text-sm text-gray-600">{course.description}</p>
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Progress</span>
                                                <span>{course.progress}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div 
                                                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                                    style={{ width: `${course.progress}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                            Continue Learning
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Badges Section */}
                        <section className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">🏆 Your Badges</h3>
                            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                                {badges.map((badge, index) => (
                                    <div key={index} className={`text-center p-4 rounded-xl ${badge.earned ? 'bg-yellow-50 border-2 border-yellow-200' : 'bg-gray-50 border-2 border-gray-200'}`}>
                                        <div className={`text-3xl mb-2 ${badge.earned ? '' : 'grayscale opacity-50'}`}>{badge.icon}</div>
                                        <div className={`text-xs font-medium ${badge.earned ? 'text-yellow-700' : 'text-gray-500'}`}>
                                            {badge.name}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
=======

                        {/* Stats Section */}
                        <section className="grid grid-cols-1 md:grid-cols-4 gap-8 py-16">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-2">10,000+</div>
                                <div className="text-gray-600">Students Enrolled</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                                <div className="text-gray-600">Video Lessons</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                                <div className="text-gray-600">Expert Instructors</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
                                <div className="text-gray-600">Success Rate</div>
                            </div>
                        </section>

                        {/* Featured Courses */}
                        <section className="py-16">
                            <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
                                Featured Courses
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {courses.slice(0, 3).map((course) => (
                                    <div
                                        key={course.id}
                                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                                    >
                                        <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-500"></div>
                                        <div className="p-6">
                                            <h4 className="text-xl font-semibold text-gray-800 mb-2">
                                                {course.title}
                                            </h4>
                                            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                                                <span>{course.lessons} lessons</span>
                                                <span>{course.duration}</span>
                                                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
                                                    {course.level}
                                                </span>
                                            </div>
                                            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                                Start Course
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {/* Courses Tab */}
                {activeTab === 'courses' && (
                    <div className="py-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8">📚 All ICT Courses</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {courses.map((course) => (
                                <div
                                    key={course.id}
                                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                                >
                                    <div className="h-32 bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                                        <span className="text-6xl">{course.thumbnail}</span>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                                    {course.title}
                                                </h3>
                                                <p className="text-sm text-gray-600 mb-3">{course.description}</p>
                                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                                    <span>📚 {course.lessons} lessons</span>
                                                    <span>⏱️ {course.duration}</span>
                                                </div>
                                            </div>
                                            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                                                {course.level}
                                            </span>
                                        </div>
                                        
                                        {course.progress > 0 && (
                                            <div className="mb-4">
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span>Progress</span>
                                                    <span>{course.progress}%</span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div 
                                                        className="bg-blue-600 h-2 rounded-full"
                                                        style={{ width: `${course.progress}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}
                                        
                                        <div className="flex space-x-3">
                                            <button 
                                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                                onClick={() => setSelectedCourse(course.id)}
                                            >
                                                {course.progress > 0 ? 'Continue' : 'Start Course'}
                                            </button>
                                            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                                Preview
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Videos Tab */}
                {activeTab === 'videos' && (
                    <div className="py-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">🎥 Video Lessons</h2>
                            <div className="flex space-x-4">
                                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>All Courses</option>
                                    <option>Programming</option>
                                    <option>Database</option>
                                    <option>Web Development</option>
                                    <option>Networks</option>
                                </select>
                                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option>All Levels</option>
                                    <option>Beginner</option>
                                    <option>Intermediate</option>
                                    <option>Advanced</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {videos.map((video) => (
                                <div key={video.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                                    <div className="relative h-40 bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                                        <span className="text-4xl">{video.thumbnail}</span>
                                        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                                            {video.duration}
                                        </div>
                                        {video.completed && (
                                            <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
                                                ✓
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold text-gray-800 mb-2">{video.title}</h3>
                                        <div className="flex items-center justify-between mb-3">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                                                video.difficulty === 'Beginner' ? 'bg-green-100 text-green-600' :
                                                video.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-600' :
                                                'bg-red-100 text-red-600'
                                            }`}>
                                                {video.difficulty}
                                            </span>
                                            <span className="text-sm text-gray-500">{video.duration}</span>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                                                {video.completed ? 'Watch Again' : 'Watch Now'}
                                            </button>
                                            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                                                📋
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Leaderboard Tab */}
                {activeTab === 'leaderboard' && (
                    <div className="py-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8">🏆 Leaderboard</h2>
                        
                        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                            <div className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white p-6">
                                <h3 className="text-xl font-bold mb-2">Weekly Champions</h3>
                                <p className="text-blue-100">Compete with fellow learners and climb the ranks!</p>
                            </div>
                            
                            <div className="p-6">
                                {leaderboard.map((user, index) => (
                                    <div key={index} className={`flex items-center justify-between p-4 rounded-lg mb-3 ${
                                        user.name === 'You' ? 'bg-blue-50 border-2 border-blue-200' : 'bg-gray-50'
                                    }`}>
                                        <div className="flex items-center space-x-4">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                                                user.rank === 1 ? 'bg-yellow-400 text-yellow-800' :
                                                user.rank === 2 ? 'bg-gray-300 text-gray-700' :
                                                user.rank === 3 ? 'bg-orange-400 text-orange-800' :
                                                'bg-blue-100 text-blue-600'
                                            }`}>
                                                {user.rank}
                                            </div>
                                            <span className="text-2xl">{user.avatar}</span>
                                            <div>
                                                <div className="font-semibold text-gray-800">{user.name}</div>
                                                <div className="text-sm text-gray-600">Level {user.level}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-blue-600">{user.xp} XP</div>
                                            {user.rank <= 3 && (
                                                <div className="text-sm text-yellow-600">
                                                    {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : '🥉'}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="mt-8 text-center">
                            <p className="text-gray-600 mb-4">Want to climb higher? Complete more lessons and quizzes!</p>
                            <button className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-yellow-600 transition-all">
                                Start Learning Now
                            </button>
                        </div>
                    </div>
                )}
=======

                {/* Instructors Tab */}
                {activeTab === 'instructors' && (
                    <div className="py-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8">
                            👨‍🏫 Meet Our Expert Instructors
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {instructors.map((instructor) => (
                                <div
                                    key={instructor.id}
                                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                                >
                                    <div className="h-32 bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                                        <span className="text-6xl">{instructor.avatar}</span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                            {instructor.name}
                                        </h3>
                                        <p className="text-blue-600 font-medium mb-2">
                                            {instructor.subject} Expert
                                        </p>
                                        <p className="text-sm text-gray-600 mb-4">{instructor.bio}</p>
                                        
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="text-sm text-gray-600">
                                                <p>📚 {instructor.experience}</p>
                                                <p>👥 {instructor.students} students</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center">
                                                    <span className="text-yellow-500">⭐</span>
                                                    <span className="text-sm font-medium ml-1">{instructor.rating}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="flex space-x-2">
                                            <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                                                View Profile
                                            </button>
                                            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                                                💬
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Want to become an instructor?</h3>
                            <p className="text-gray-600 mb-6">Share your knowledge and help thousands of HSC students succeed in ICT.</p>
                            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                                Apply to Teach
                            </button>
                        </div>
                    </div>
                )}
=======

                {/* Donation Tab */}
                {activeTab === 'donation' && (
                    <div className="py-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl font-bold text-gray-800 mb-6">
                                💝 Support Free ICT Education
                            </h2>
                            <p className="text-xl text-gray-600 mb-8">
                                Help us make quality ICT education accessible to all HSC students
                                across Bangladesh. Your donation helps us create more content and
                                reach more students.
                            </p>

                            {/* Impact Stats */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                                <div className="bg-green-50 rounded-xl p-6">
                                    <div className="text-3xl mb-2">🎓</div>
                                    <div className="text-2xl font-bold text-green-600">15,000+</div>
                                    <div className="text-sm text-green-700">Students Helped</div>
                                </div>
                                <div className="bg-blue-50 rounded-xl p-6">
                                    <div className="text-3xl mb-2">📚</div>
                                    <div className="text-2xl font-bold text-blue-600">200+</div>
                                    <div className="text-sm text-blue-700">Free Lessons Created</div>
                                </div>
                                <div className="bg-yellow-50 rounded-xl p-6">
                                    <div className="text-3xl mb-2">🏆</div>
                                    <div className="text-2xl font-bold text-yellow-600">95%</div>
                                    <div className="text-sm text-yellow-700">Success Rate</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                                <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                                    <div className="text-3xl mb-3">🌟</div>
                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                        ৳500
                                    </div>
                                    <p className="text-gray-600 mb-4">
                                        Sponsor 1 student for a month
                                    </p>
                                    <ul className="text-sm text-gray-600 mb-4 text-left">
                                        <li>• Access to all courses</li>
                                        <li>• Practice quizzes</li>
                                        <li>• Progress tracking</li>
                                    </ul>
                                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                                        Donate ৳500
                                    </button>
                                </div>
                                <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-yellow-400 hover:shadow-xl transition-shadow relative">
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
                                        Most Popular
                                    </div>
                                    <div className="text-3xl mb-3">⭐</div>
                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                        ৳2000
                                    </div>
                                    <p className="text-gray-600 mb-4">
                                        Sponsor 5 students for a month
                                    </p>
                                    <ul className="text-sm text-gray-600 mb-4 text-left">
                                        <li>• Everything in ৳500 plan</li>
                                        <li>• Live doubt sessions</li>
                                        <li>• Certificate of completion</li>
                                        <li>• Priority support</li>
                                    </ul>
                                    <button className="w-full bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors font-semibold">
                                        Donate ৳2000
                                    </button>
                                </div>
                                <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                                    <div className="text-3xl mb-3">🚀</div>
                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                        ৳5000
                                    </div>
                                    <p className="text-gray-600 mb-4">
                                        Sponsor 10+ students for a month
                                    </p>
                                    <ul className="text-sm text-gray-600 mb-4 text-left">
                                        <li>• Everything in ৳2000 plan</li>
                                        <li>• 1-on-1 mentorship</li>
                                        <li>• Career guidance</li>
                                        <li>• Recognition as sponsor</li>
                                    </ul>
                                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                                        Donate ৳5000
                                    </button>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-blue-50 to-yellow-50 rounded-xl shadow-lg p-8">
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                    💰 Custom Donation
                                </h3>
                                <p className="text-gray-600 mb-6">Every contribution makes a difference!</p>
                                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                                    <input
                                        type="number"
                                        placeholder="Enter amount (৳)"
                                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                                        Donate Now 💝
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
=======
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-12 mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-yellow-500 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">📚</span>
                                </div>
                                <span className="text-xl font-bold">ICT Buddy</span>
                            </div>
                            <p className="text-gray-400 mb-4">
                                Making ICT education simple, fun, and accessible for all HSC students in Bangladesh.
                            </p>
                            <div className="flex space-x-3">
                                <div className="bg-blue-600 px-2 py-1 rounded text-sm">📱 Mobile App</div>
                                <div className="bg-green-600 px-2 py-1 rounded text-sm">🌐 Web Platform</div>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">📚 Courses</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li className="hover:text-white cursor-pointer">💻 Programming Fundamentals</li>
                                <li className="hover:text-white cursor-pointer">🗄️ Database Management</li>
                                <li className="hover:text-white cursor-pointer">🌐 Web Development</li>
                                <li className="hover:text-white cursor-pointer">🔗 Computer Networks</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">🎯 Features</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li className="hover:text-white cursor-pointer">🏆 Gamification</li>
                                <li className="hover:text-white cursor-pointer">📊 Progress Tracking</li>
                                <li className="hover:text-white cursor-pointer">🎥 Video Lessons</li>
                                <li className="hover:text-white cursor-pointer">💬 Community Support</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">🤝 Connect</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li className="hover:text-white cursor-pointer">📘 Facebook</li>
                                <li className="hover:text-white cursor-pointer">📺 YouTube</li>
                                <li className="hover:text-white cursor-pointer">💬 Telegram</li>
                                <li className="hover:text-white cursor-pointer">📱 WhatsApp</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                        <p className="mb-2">
                            &copy; 2024 ICT Buddy. All rights reserved. Made with ❤️ for HSC students.
                        </p>
                        <p className="text-sm">
                            🚀 Empowering the next generation of tech leaders in Bangladesh
                        </p>
                    </div>
                </div>
            </footer>
=======
        </div>
    );
}

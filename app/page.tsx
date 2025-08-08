'use client';

import { useState } from 'react';

export default function Page() {
    const [activeTab, setActiveTab] = useState('home');

    const courses = [
        {
            id: 1,
            title: 'Programming Fundamentals',
            lessons: 24,
            duration: '8 hours',
            level: 'Beginner',
        },
        {
            id: 2,
            title: 'Database Management',
            lessons: 18,
            duration: '6 hours',
            level: 'Intermediate',
        },
        { id: 3, title: 'Web Development', lessons: 32, duration: '12 hours', level: 'Advanced' },
        {
            id: 4,
            title: 'Computer Networks',
            lessons: 20,
            duration: '7 hours',
            level: 'Intermediate',
        },
    ];

    const instructors = [
        {
            name: 'Dr. Rahman Ahmed',
            subject: 'Programming',
            experience: '10+ years',
            students: '5000+',
        },
        {
            name: 'Prof. Fatima Khan',
            subject: 'Database',
            experience: '8+ years',
            students: '3500+',
        },
        {
            name: 'Eng. Karim Hassan',
            subject: 'Networks',
            experience: '12+ years',
            students: '4200+',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Header */}
            <header className="bg-white shadow-lg sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        {/* Logo */}
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">ICT</span>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-800">ICT Academy</h1>
                                <p className="text-xs text-gray-500">HSC ICT Made Easy</p>
                            </div>
                        </div>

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
                                Home
                            </button>
                            <button
                                onClick={() => setActiveTab('courses')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'courses'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                Courses
                            </button>
                            <button
                                onClick={() => setActiveTab('instructors')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'instructors'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                Instructors
                            </button>
                            <button
                                onClick={() => setActiveTab('donation')}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeTab === 'donation'
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600'
                                }`}
                            >
                                Support Us
                            </button>
                        </nav>

                        {/* CTA Button */}
                        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105">
                            Start Learning
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Home Tab */}
                {activeTab === 'home' && (
                    <div>
                        {/* Hero Section */}
                        <section className="text-center py-16">
                            <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
                                Master{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                    ICT
                                </span>{' '}
                                for HSC
                            </h2>
                            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                                Comprehensive ICT courses designed specifically for HSC students.
                                Learn programming, databases, web development, and computer networks
                                with expert instructors.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105">
                                    Explore Courses
                                </button>
                                <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors">
                                    Watch Demo
                                </button>
                            </div>
                        </section>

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
                        <h2 className="text-3xl font-bold text-gray-800 mb-8">All ICT Courses</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {courses.map((course) => (
                                <div
                                    key={course.id}
                                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                                {course.title}
                                            </h3>
                                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                                                <span>📚 {course.lessons} lessons</span>
                                                <span>⏱️ {course.duration}</span>
                                            </div>
                                        </div>
                                        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                                            {course.level}
                                        </span>
                                    </div>
                                    <div className="flex space-x-3">
                                        <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                            Enroll Now
                                        </button>
                                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                            Preview
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Instructors Tab */}
                {activeTab === 'instructors' && (
                    <div className="py-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8">
                            Meet Our Expert Instructors
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {instructors.map((instructor, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
                                >
                                    <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full mx-auto mb-4"></div>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                        {instructor.name}
                                    </h3>
                                    <p className="text-blue-600 font-medium mb-2">
                                        {instructor.subject} Expert
                                    </p>
                                    <div className="text-sm text-gray-600 space-y-1">
                                        <p>📚 {instructor.experience} experience</p>
                                        <p>👥 {instructor.students} students taught</p>
                                    </div>
                                    <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                        View Profile
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Donation Tab */}
                {activeTab === 'donation' && (
                    <div className="py-8">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl font-bold text-gray-800 mb-6">
                                Support ICT Education
                            </h2>
                            <p className="text-xl text-gray-600 mb-12">
                                Help us make quality ICT education accessible to all HSC students
                                across Bangladesh. Your donation helps us create more content and
                                reach more students.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                                <div className="bg-white rounded-xl shadow-lg p-8">
                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                        ৳500
                                    </div>
                                    <p className="text-gray-600 mb-4">
                                        Sponsor 1 student for a month
                                    </p>
                                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                        Donate ৳500
                                    </button>
                                </div>
                                <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-blue-600">
                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                        ৳2000
                                    </div>
                                    <p className="text-gray-600 mb-4">
                                        Sponsor 5 students for a month
                                    </p>
                                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                        Donate ৳2000
                                    </button>
                                </div>
                                <div className="bg-white rounded-xl shadow-lg p-8">
                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                        ৳5000
                                    </div>
                                    <p className="text-gray-600 mb-4">
                                        Sponsor 10+ students for a month
                                    </p>
                                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                        Donate ৳5000
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-lg p-8">
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                    Custom Donation
                                </h3>
                                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                                    <input
                                        type="number"
                                        placeholder="Enter amount (৳)"
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />

                                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                        Donate Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-12 mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">ICT</span>
                                </div>
                                <span className="text-xl font-bold">ICT Academy</span>
                            </div>
                            <p className="text-gray-400">
                                Making ICT education accessible for all HSC students in Bangladesh.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Courses</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>Programming</li>
                                <li>Database</li>
                                <li>Web Development</li>
                                <li>Computer Networks</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Support</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>Help Center</li>
                                <li>Contact Us</li>
                                <li>Community</li>
                                <li>Donate</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Connect</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>Facebook</li>
                                <li>YouTube</li>
                                <li>Telegram</li>
                                <li>WhatsApp</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                        <p>
                            &copy; 2024 ICT Academy. All rights reserved. Made with ❤️ for HSC
                            students.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

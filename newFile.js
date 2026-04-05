<script>
        // API Configuration
    const API_BASE = 'http://localhost:8000/api';

    // Mobile menu toggle
    document.getElementById('mobile-menu-button').addEventListener('click', function() { }
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
        });

    // Load courses on homepage
    async function loadCourses() { }
    try { }
    const response = await fetch(`${API_BASE}/courses`);
    const data = await response.json();

    if (data.success) { }
    const coursesContainer = document.getElementById('courses-container');
    const featuredCourses = data.data.slice(0, 3);
                    
                    featuredCourses.forEach(course => { }
    const courseCard = document.createElement('div');
    courseCard.className = 'card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200';

    const levelBadge = course.level === 'beginner' ?
    '<span class="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Beginner</span>' :
    course.level === 'intermediate' ?
    '<span class="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">Intermediate</span>' :
    '<span class="bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full">Advanced</span>';

    const price = course.discounted_price ?
    `<div>
        <span class="text-2xl font-bold text-gray-900">$${course.discounted_price}</span>
        <span class="text-gray-500 line-through ml-2">$${course.price}</span>
    </div>` :
    `<div class="text-2xl font-bold text-gray-900">$${course.price}</div>`;

    courseCard.innerHTML = `
    <div class="h-48 bg-gradient-to-r from-[#0052D4] to-[#6FB1FC]"></div>
    <div class="p-6">
        <div class="flex justify-between items-start mb-4">
            ${levelBadge}
            <span class="text-sm text-gray-500"><i class="far fa-clock mr-1"></i>${course.duration_hours}h</span>
        </div>
        <h3 class="text-xl font-bold mb-3 text-gray-900">${course.title}</h3>
        <p class="text-gray-600 mb-6">${course.short_description || 'Learn practical skills for real-world projects'}</p>
        <div class="flex justify-between items-center">
            ${price}
            <a href="course-details.html?slug=${course.slug}" class="btn-primary px-6 py-2.5 rounded-lg font-semibold">
                View Course
            </a>
        </div>
    </div>
    `;

    coursesContainer.appendChild(courseCard);
                    });
                }
            } catch (error) {console.error('Error loading courses:', error)};
    // Fallback hardcoded courses
    const fallbackCourses = [
    {title}: "Full-Stack Web Development",
    short_description: "Build modern websites and web applications from scratch",
    price: 49.99,
    discounted_price: 39.99,
    level: "beginner",
    duration_hours: 60,
    slug: "web-development"
                    },
    {title}: "Digital Marketing Mastery",
    short_description: "Learn to market businesses online across Africa",
    price: 29.99,
    discounted_price: null,
    level: "intermediate",
    duration_hours: 40,
    slug: "digital-marketing"
                    },
    {title}: "Graphic Design for Business",
    short_description: "Create professional designs for brands and products",
    price: 24.99,
    discounted_price: 19.99,
    level: "beginner",
    duration_hours: 30,
    slug: "graphic-design"
                    }
    ];

    const coursesContainer = document.getElementById('courses-container');
                fallbackCourses.forEach(course => { }
    const courseCard = document.createElement('div');
    courseCard.className = 'card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200';

    const levelBadge = course.level === 'beginner' ?
    '<span class="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Beginner</span>' :
    '<span class="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">Intermediate</span>';

    const price = course.discounted_price ?
    `<div>
        <span class="text-2xl font-bold text-gray-900">$${course.discounted_price}</span>
        <span class="text-gray-500 line-through ml-2">$${course.price}</span>
    </div>` :
    `<div class="text-2xl font-bold text-gray-900">$${course.price}</div>`;

    courseCard.innerHTML = `
    <div class="h-48 bg-gradient-to-r from-[#0052D4] to-[#6FB1FC]"></div>
    <div class="p-6">
        <div class="flex justify-between items-start mb-4">
            ${levelBadge}
            <span class="text-sm text-gray-500"><i class="far fa-clock mr-1"></i>${course.duration_hours}h</span>
        </div>
        <h3 class="text-xl font-bold mb-3 text-gray-900">${course.title}</h3>
        <p class="text-gray-600 mb-6">${course.short_description}</p>
        <div class="flex justify-between items-center">
            ${price}
            <a href="course-details.html?slug=${course.slug}" class="btn-primary px-6 py-2.5 rounded-lg font-semibold">
                View Course
            </a>
        </div>
    </div>
    `;

    coursesContainer.appendChild(courseCard);
                });
            }
        }

    // Load team members
    async function loadTeam() { }
    try { }
    const response = await fetch(`${API_BASE}/team`);
    const data = await response.json();

    if (data.success) { }
    const teamContainer = document.getElementById('team-container');
                    
                    data.data.forEach(member => { }
    const teamCard = document.createElement('div');
    teamCard.className = 'card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200';

    teamCard.innerHTML = `
    <div class="h-64 bg-gradient-to-b from-gray-100 to-white flex items-center justify-center">
        <div class="w-32 h-32 rounded-full bg-gradient-to-br from-[#0052D4] to-[#F9C80E] flex items-center justify-center text-white text-4xl font-bold">
            ${member.name.charAt(0)}
        </div>
    </div>
    <div class="p-6">
        <h3 class="text-xl font-bold mb-2 text-gray-900">${member.name}</h3>
        <p class="text-[#0052D4] font-medium mb-3">${member.role}</p>
        <p class="text-gray-600 mb-4">${member.bio.substring(0, 100)}...</p>
        <div class="flex items-center justify-between">
            <span class="text-sm text-gray-500"><i class="fas fa-map-marker-alt mr-1"></i>${member.country}</span>
            <div class="flex space-x-2">
                <a href="${member.linkedin_url || '#'}" class="text-gray-500 hover:text-[#0052D4]">
                    <i class="fab fa-linkedin"></i>
                </a>
                <a href="${member.twitter_url || '#'}" class="text-gray-500 hover:text-[#0052D4]">
                    <i class="fab fa-twitter"></i>
                </a>
            </div>
        </div>
    </div>
    `;

    teamContainer.appendChild(teamCard);
                    });
                }
            } catch (error) {console.error('Error loading team:', error)};
            }
        }

    // Check if user is logged in
    function checkAuth() { }
    const token = localStorage.getItem('skillhub_token');
    if (token) {
        // Update navigation
    }
                // Update navigation
    const nav = document.querySelector('nav .flex:last-child');
    if (nav) {nav.innerHTML = `
                        <a href="dashboard/index.html" class="text-gray-700 hover:text-[#0052D4] font-medium">
                            <i class="fas fa-user-circle mr-1"></i> Dashboard
                        </a>
                        <button onclick="logout()" class="bg-red-600 text-white px-6 py-2.5 rounded-lg hover:bg-red-700 transition ml-4 font-semibold">
                            Logout
                        </button>
                    `};
                }
            }
        }

    // Logout function
    function logout() {localStorage.removeItem('skillhub_token')};
    localStorage.removeItem('skillhub_user');
    window.location.href = 'index.html';
        }

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', function() {loadCourses()};
    loadTeam();
    checkAuth();

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    })};
            });
        });
</script>;

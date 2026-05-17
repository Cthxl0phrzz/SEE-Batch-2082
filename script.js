const students = [
  { name:"Abishek Shrestha", roll:1, mentality:"....", gpa:0.0, dob:"2066-12-04", image:"Abishek Shrestha.jpeg" },
  { name:"Aliza Dhakal", roll:2, mentality:"....", gpa:0.0, dob:"2067-05-14", image:"" },
  { name:"Amrita Pariyar", roll:3, mentality:"....", gpa:0.0, dob:"2066-04-07", image:"" },
  { name:"Aaryan Shrestha", roll:4, mentality:"....", gpa:0.0, dob:"2066-05-13", image:"Aryan Shrestha.jpg" },
  { name:"Aayush Katwal", roll:5, mentality:"....", gpa:0.0, dob:"2067-05-14", image:"" },
  { name:"Aayush Tamang", roll:6, mentality:"....", gpa:0.0, dob:"2066-08-08", image:"Aayush Tamang.png" },
  { name:"Bikesh Shrestha", roll:7, mentality:"....", gpa:0.0, dob:"2066-12-09", image:"Bikesh Shrestha.jpeg" },
  { name:"Bimala Bhandari", roll:8, mentality:"....", gpa:0.0, dob:"2066-12-09", image:"" },
  { name:"Chitrakala Subedi", roll:9, mentality:"....", gpa:0.0, dob:"2066-11-05", image:"" },
  { name:"Damarkumari Shrestha", roll:10, mentality:"....", gpa:0.0, dob:"2064-08-13", image:"Damar Kumari Stha.jpg" },
  { name:"David Tajpuriya", roll:11, mentality:"....", gpa:0.0, dob:"2066-08-07", image:"David Tajpuriya.jpeg" },
{ name:"Denisha Adhikari", roll:12, mentality:"....", gpa:0.0, dob:"2067-08-02", image:"" },
{ name:"Deepa Adhikari", roll:13, mentality:"....", gpa:0.0, dob:"2067-01-10", image:"Deepa Adhikari.jpeg" },
{ name:"Dipjalsingh Basnet", roll:14, mentality:"....", gpa:0.0, dob:"2067-05-10", image:"Dipjalsingh Basnet.jpeg" },
{ name:"Dibya Tamang", roll:15, mentality:"....", gpa:0.0, dob:"2068-05-01", image:"" },
{ name:"Diyasha Ghimire", roll:16, mentality:"....", gpa:0.0, dob:"2068-06-19", image:"" },
{ name:"Hina Kharel", roll:17, mentality:"....", gpa:0.0, dob:"2068-04-15", image:"Hina Kharel.jpeg" },
{ name:"Jenisha Adhikari", roll:18, mentality:"....", gpa:0.0, dob:"2064-09-04", image:"" },
{ name:"Jesika Karki", roll:19, mentality:"....", gpa:0.0, dob:"2067-03-28", image:"" },
{ name:"Karuna Bhandari", roll:20, mentality:"....", gpa:0.0, dob:"2065-05-01", image:"" },
{ name:"Kripa Niroula", roll:21, mentality:"....", gpa:0.0, dob:"2068-01-08", image:"Kripa Niroula.jpeg" },
{ name:"Kritika Phuyal", roll:22, mentality:"....", gpa:0.0, dob:"2067-09-07", image:"" },
{ name:"Manab Sangraula", roll:23, mentality:"....", gpa:0.0, dob:"2067-01-10", image:"Manab Sangraula.jpg" },
{ name:"Manjil Prriyar", roll:24, mentality:"....", gpa:0.0, dob:"2067-03-27", image:"" },
{ name:"Neharika Dahal", roll:25, mentality:"....", gpa:0.0, dob:"2070-07-07", image:"" },
{ name:"Pabitra Gautam ", roll:26, mentality:"....", gpa:0.0, dob:"2066-07-27", image:"" },
{ name:"Phadhindra Ghimire", roll:27, mentality:"....", gpa:0.0, dob:"2067-04-25", image:"" },
{ name:"Prakriti Dahal", roll:28, mentality:"....", gpa:0.0, dob:"2066-10-21", image:"Prakriti Dahal.jpg" },
{ name:"Pratistha Mishra", roll:29, mentality:"....", gpa:0.0, dob:"2066-03-16", image:"" },
{ name:"Prayush Darji", roll:30, mentality:"....", gpa:0.0, dob:"2067-07-12", image:"" },
{ name:"Radhika Mardi", roll:31, mentality:"....", gpa:0.0, dob:"2066-12-23", image:"" },
{ name:"Raghav Dhamala ", roll:32, mentality:"....", gpa:0.0, dob:"2065-04-05", image:"" },
{ name:"Raj Silwal", roll:33, mentality:"....", gpa:0.0, dob:"2066-08-12", image:"Raj Silwal.jpeg" },
{ name:" Ridam Khadka", roll:34, mentality:"....", gpa:0.0, dob:"2066-11-20", image:"Ridam Khadka.jpeg" },
{ name:"Ridima Poudel", roll:35, mentality:"....", gpa:0.0, dob:"2066-04-04", image:"" },
{ name:"Rhibas Basnet", roll:36, mentality:"....", gpa:0.0, dob:"2067-07-28", image:"" },
{ name:"Riyasha Bhandari", roll:37, mentality:"....", gpa:0.0, dob:"2066-03-11", image:"" },
{ name:"Sadikshya Bhandari", roll:38, mentality:"....", gpa:0.0, dob:"2067-09-26", image:"" },
{ name:"Saphal Dahal", roll:39, mentality:"....", gpa:0.0, dob:"2067-01-05", image:"Saphal Dahal.jpeg" },
{ name:"Sagar Rokka", roll:40, mentality:"....", gpa:0.0, dob:"2066-11-01", image:"Sagar Rokka .jpeg" },
{   name:"Samikshya Niroula", roll:41, mentality:"....", gpa:0.0, dob:"2066-12-28", image:"" },
{ name:"Sujan Nepali", roll:42, mentality:"....", gpa:0.0, dob:"2064-07-24", image:"Sujan Nepali.jpeg" },
{ name:"Yuna Thapa", roll:43, mentality:"....", gpa:0.0, dob:"2067-05-03", image:"" },
{ name:"YunchhoHang Limbu", roll:44, mentality:"....", gpa:0.0, dob:"2067-01-02", image:"yunchhoHang Limbu.jpg" },
];

const teachers = [
  { name:"Mr. Kamal Thapa", behavior:"A patient and inspiring mathematics teacher who demands excellence while providing clear guidance. Known for his methodical approach to problem-solving and dedication to helping struggling students. Creates a disciplined learning environment that fosters growth.", image:"Kamal Thapa.jpeg" },
  { name:"Ms. Puja Pokhrel", behavior:"A fun and engaging accounting teacher who makes learning enjoyable. Known for her creativity in the classroom and her ability to connect with students.", image:"Puja Pokhrel.jpeg" },
  { name:"Mr. Netra Bhandari", behavior:"A knowledgeable and approachable science teacher with extensive research experience. Makes complex scientific concepts accessible through practical demonstrations and real-world applications. Encourages curiosity and critical thinking in his students.", image:"Netra Bhandari.jpeg" },
  { name:"Mr. Gyatri Neupane", behavior:"An encouraging and supportive English teacher who believes in every student's potential. Creates an inclusive classroom atmosphere where students feel safe to express themselves. Uses innovative teaching methods to make literature engaging and relevant", image:"Gyatri Neupane.jpeg"},
  { name:"Mr. Ram Neupane", behavior:"A strict but fair Nepali language teacher who preserves cultural heritage. Makes traditional literature accessible to modern students while encouraging creative expression in the mother tongue. Promotes cultural pride and linguistic diversity.", image:"Ram Neupane.jpeg" },
  { name:"Ms. Yam Shrestha", behavior:"A dedicated and compassionate Opt.Maths teacher who is committed to student success. Provides individualized support and creates a nurturing learning environment.", image:"Yam Shrestha.jpeg" },
  { name:"Mr. PremBabu Subedi", behavior:"A disciplined and fair history teacher who brings the past to life through engaging storytelling. Emphasizes the importance of understanding historical context for current events. Encourages students to think critically about historical narratives.", image:"PremBabu Subedi.jpeg" }
];

const events = [
  // BATCH 2082 MEMORIES GALLERY
  { name:"Final Day Of Class ", date:"2082-12-06", type:"Photo", description:"Final Day of Class Batch 2082.", image:"last day of class.jpeg" },
  { name:"Last Class of Account Subject", date:"2024-02-15", type:"Photo", description:"Last class of Account Subjet ", image:"last day of account class.jpeg" },
  { name:"Group Picture Of SEC A", date:"2024-02-15", type:"Photo", description:"A Random Group Photo wityh Account Ma'am", image:"secc A.jpeg" },
  { name:"Group picture of girls", date:"2024-01-20", type:"Photo", description:"Girls Grp Pic ", image:"girls.jpeg" },
  { name:"Another Girls Group Photo", date:"2024-01-20", type:"Photo", description:"Another Girls Group Photo", image:"girls.0.jpeg" },
  { name:"Boys Group Photo", date:"2024-01-21", type:"Photo", description:"Boys Group Photo", image:"bros.jpeg" },
  { name:"First Group Picture Heading to Darzelling", date:"2024-01-21", type:"Photo", description:"First Group Picture Heading to Darzelling", image:"Gadi bigerako aabasta.jpeg" },
  { name:"Second Group Picture at Darzelling", date:"2024-01-30", type:"Photo", description:"Another one ", image:"Gadi bigreako aabaasta.jpeg" },
  { name:"Notes from the Journey", date:"2024-01-30", type:"Photo", description:"Notes of Friend while heading to Darzelling ", image:"Heading to Darzelling.jpeg" },
  { name:"Boys Group Photo at Darzelling", date:"2024-01-30", type:"Photo", description:"Group photo at National Zoo of India In Darzelling", image:"Grp.jpeg" },
  { name:"Girls Group Photo", date:"2024-03-05", type:"Photo", description:"Girls ", image:"justjust.jpeg" },
  { name:"A Random Temple in Darzelling", date:"2024-03-05", type:"Photo", description:"A Random Templr in Darzelling ", image:"Temple .jpeg" },
  { name:"A Random Group Photo", date:"2024-03-06", type:"Photo", description:"A Random Group PHoto .", image:"randommmm.jpeg" },
  { name:"A Random Group Photo", date:"2024-03-07", type:"Photo", description:"A Random Group Photo.00", image:"rANDom photo click.jpeg" },
  { name:"Lunch Time at Darzelling", date:"2024-03-05", type:"Photo", description:"Eating Lunch At Darzelling.", image:"Lunch time at tour.jpeg" },
  { name:"Final Group Photo", date:"2024-03-08", type:"Photo", description:"A Group Photo After the Program of Leo Club .", image:"leo club .0.jpeg" },
  { name:"Leo Club Program", date:"2024-03-09", type:"Photo", description:"A Random Program OF LEo Club in OUr School .", image:"leo club program.jpeg" },
  { name:"Gumba", date:"2024-03-07", type:"Photo", description:"Gumba Spotted at Tour.", image:"Gumba.jpeg" },
  { name:"Darzelling Museum", date:"2024-03-07", type:"Photo", description:"Darzelling Museum .", image:"Darzelling Museum 1.jpeg" },
  { name:"Darzelling Museum 2", date:"2024-03-07", type:"Photo", description:"Darzelling Museum.", image:"Darzelling Museum 2.jpeg" },
  { name:"Darzelling Museum 3", date:"2024-03-08", type:"Photo", description:"Darzelling Museum", image:"Darzelling Museum 3.jpeg" },
  { name:"Darzelling Museum 4", date:"2024-03-06", type:"Photo", description:"Darzelling Museum", image:"Darzelling Museum4.jpeg" },
  { name:"Darzelling Museum 5", date:"2024-03-09", type:"Photo", description:"Darzelling Museum", image:"Darzelling Museum 5.jpeg" },
  { name:"Class 9", date:"2024-03-05", type:"Photo", description:"Class 9 random pic", image:"Class 9 2.jpeg" },
  { name:"Class 9", date:"2024-03-04", type:"Photo", description:"Class 9 pic", image:"class 9 1.jpeg" },
  { name:"Backbenchers", date:"2024-02-22", type:"Photo", description:"Backbenchers", image:"Backbenchers .jpeg" },
];

// Determine current page
const currentPage = window.location.pathname.split('/').pop();
let currentMode = "students";

if (currentPage === "teachers.html") {
  currentMode = "teachers";
} else if (currentPage === "students.html") {
  currentMode = "students";
} else if (currentPage === "events.html") {
  currentMode = "events";
} else {
  currentMode = "dashboard";
}

const profileGrid = document.getElementById("profileGrid");
const searchInput = document.getElementById("searchInput");
const gpaFilter = document.getElementById("gpaFilter");
const gpaValue = document.getElementById("gpaValue");
const summaryStudents = document.getElementById("summaryStudents");
const summaryTeachers = document.getElementById("summaryTeachers");
const detailsModal = document.getElementById("detailsModal");
const closeModal = document.getElementById("closeModal");
const detailsImage = document.getElementById("detailsImage");
const detailsName = document.getElementById("detailsName");
const detailsText = document.getElementById("detailsText");
const detailsType = document.getElementById("detailsType");
const coverInput = document.getElementById("coverInput");
const previewImage = document.getElementById("previewImage");
const coverBanner = document.querySelector(".cover-banner");
const ctaExplore = document.getElementById("ctaExplore");
const toggleTheme = document.getElementById("toggleTheme");

let darkMode = false;

function updateSummary() {
  if (summaryStudents) summaryStudents.innerText = students.length;
  if (summaryTeachers) summaryTeachers.innerText = teachers.length;
}

function getFilteredProfiles() {
  const term = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const minGpa = gpaFilter ? parseFloat(gpaFilter.value) : 0;
  
  let list;
  if (currentMode === "events") {
    list = events;
  } else if (currentMode === "students") {
    list = students;
  } else {
    list = teachers;
  }

  return list.filter(profile => {
    if (currentMode === "events") {
      const eventTypeFilter = document.getElementById("eventTypeFilter");
      const typeFilter = eventTypeFilter ? eventTypeFilter.value : "";
      const baseSearch = `${profile.name} ${profile.date}`.toLowerCase();
      const textMatch = baseSearch.includes(term);
      const typeMatch = !typeFilter || profile.type === typeFilter;
      return textMatch && typeMatch;
    } else {
      const baseSearch = `${profile.name} ${profile.roll ?? ""} ${profile.mentality ?? profile.behavior}`.toLowerCase();
      const textMatch = baseSearch.includes(term);
      const gpaMatch = currentMode === "students" ? profile.gpa >= minGpa : true;
      return textMatch && gpaMatch;
    }
  });
}

function renderProfiles() {
  if (!profileGrid) return;

  const data = getFilteredProfiles();
  profileGrid.innerHTML = "";
  if (!data.length) {
    profileGrid.innerHTML = `<div class='empty'>No items found. Try a different filter.</div>`;
    return;
  }

  data.forEach(item => {
    const card = document.createElement("article");
    card.className = "profile-card";
    
    if (currentMode === "events") {
      const displayImage = item.type === "Photo" ? item.image : item.video;
      const resolvedImage = displayImage && displayImage.trim() ? displayImage : 'https://via.placeholder.com/400x400?text=No+Image';
      card.innerHTML = `
        <img src="${resolvedImage}" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x400?text=No+Image'">
        <div class="profile-body">
          <p class="tag">${item.type}</p>
          <p>${item.name} • ${item.date}</p>
        </div>
      `;
      card.onclick = () => openDetails({ ...item, displayImage: resolvedImage });
    } else {
      const subtext = currentMode === "students" ? `Roll No: ${item.roll}` : `Behavior: ${item.behavior}`;
      const resolvedImage = item.image && item.image.trim() ? item.image : 'https://via.placeholder.com/400x400?text=No+Image';
      card.innerHTML = `
        <img src="${resolvedImage}" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x400?text=No+Image'">
        <h3 class="profile-name">${item.name}</h3>
        <div class="profile-body">
          <p class="tag">${currentMode === "students" ? "Student" : "Teacher"}</p>
          <p>${subtext}</p>
        </div>
      `;
      card.onclick = () => openDetails({ ...item, image: resolvedImage });
    }
    
    profileGrid.appendChild(card);
  });
}

function openDetails(profile) {
  if (!detailsModal) return;

  if (currentMode === "events") {
    // Handle events display
    const detailsImage = document.getElementById("detailsImage");
    const detailsVideo = document.getElementById("detailsVideo");
    
    if (profile.type === "Video") {
      detailsImage.style.display = "none";
      detailsVideo.style.display = "block";
      detailsVideo.src = profile.displayImage || profile.video;
    } else {
      detailsImage.style.display = "block";
      detailsVideo.style.display = "none";
      detailsImage.src = profile.displayImage || profile.image;
      detailsImage.alt = profile.name;
      detailsImage.onerror = () => {
        detailsImage.src = 'https://via.placeholder.com/400x400?text=No+Image';
      };
    }
    
    detailsName.innerText = profile.name;
    detailsType.innerText = `${profile.type} • ${profile.date}`;
    detailsText.innerText = profile.description;
  } else {
    // Handle student/teacher display
    const resolvedImage = profile.image && profile.image.trim() ? profile.image : 'https://via.placeholder.com/400x400?text=No+Image';
    detailsImage.src = resolvedImage;
    detailsImage.alt = profile.name;
    detailsImage.onerror = () => {
      detailsImage.src = 'https://via.placeholder.com/400x400?text=No+Image';
    };

    detailsName.innerText = profile.name;
    detailsType.innerText = currentMode === "students" ? "Student Profile" : "Teacher Profile";

    if (currentMode === "students") {
      detailsText.innerText = `Roll: ${profile.roll}\nDOB: ${profile.dob}\nGPA: ${profile.gpa.toFixed(2)}\nMentality: ${profile.mentality}`;
    } else {
      detailsText.innerText = `Behavior: ${profile.behavior}`;
    }
  }

  detailsModal.classList.remove("hidden");
}

function closeDetails() {
  if (!detailsModal) return;
  detailsModal.classList.add("hidden");
}

function setCoverImage(dataUrl) {
  if (!dataUrl || !coverBanner) return;
  coverBanner.style.backgroundImage = `url('${dataUrl}')`;
  coverBanner.style.backgroundSize = "cover";
  coverBanner.style.backgroundPosition = "center";
  if (previewImage) {
    previewImage.src = dataUrl;
    previewImage.style.display = "block";
  }
  localStorage.setItem("batchCoverImage", dataUrl);
}

function loadCoverImage() {
  if (!coverBanner) return;
  const saved = localStorage.getItem("batchCoverImage");
  if (saved) {
    setCoverImage(saved);
  }
}

if (coverInput) {
  coverInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setCoverImage(dataUrl);
    };
    reader.readAsDataURL(file);
  });
}

loadCoverImage();

if (ctaExplore) {
  ctaExplore.addEventListener("click", () => document.getElementById("mainContent").scrollIntoView({ behavior: "smooth" }));
}

if (toggleTheme) {
  toggleTheme.addEventListener("click", () => {
    darkMode = !darkMode;
    document.body.classList.toggle("light-mode", !darkMode);
    toggleTheme.innerText = darkMode ? "Light Mode" : "Dark Mode";
  });
}

if (searchInput) {
  searchInput.addEventListener("input", renderProfiles);
}

if (gpaFilter && gpaValue) {
  gpaFilter.addEventListener("input", () => {
    gpaValue.innerText = parseFloat(gpaFilter.value).toFixed(1);
    renderProfiles();
  });
}

const eventTypeFilter = document.getElementById("eventTypeFilter");
if (eventTypeFilter) {
  eventTypeFilter.addEventListener("change", renderProfiles);
}

if (closeModal) {
  closeModal.addEventListener("click", closeDetails);
}

if (detailsModal) {
  detailsModal.addEventListener("click", e => { if (e.target === detailsModal) closeDetails(); });
}

updateSummary();
if (currentMode !== "dashboard") {
  renderProfiles();
}

// Enhanced animations and effects
document.addEventListener('DOMContentLoaded', function() {
  // Disable heavy animations on student/teacher pages, keep only transitions and magnetic effects
  if (currentMode !== 'dashboard') {
    // Remove all animations except transition on profile pages
    const profileCards = document.querySelectorAll('.profile-card');
    profileCards.forEach(card => {
      card.style.animation = 'none';
      card.style.opacity = '1';
    });

    // Disable description and gallery card animations
    const descItems = document.querySelectorAll('.description-item');
    descItems.forEach(item => {
      item.style.animation = 'none';
    });

    const galleryCards = document.querySelectorAll('.gallery-card');
    galleryCards.forEach(card => {
      card.style.animation = 'none';
    });

    // Exit early for profile pages - do not run dashboard animations
    return;
  }

  // Add smooth scroll behavior for navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Add parallax effect to cover banner
  const coverBanner = document.querySelector('.cover-banner');
  if (coverBanner) {
    window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      coverBanner.style.transform = `translateY(${rate}px)`;
    });
  }

  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255, 255, 255, 0.3)';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'ripple 0.6s linear';
      ripple.style.left = (e.offsetX - 10) + 'px';
      ripple.style.top = (e.offsetY - 10) + 'px';
      ripple.style.width = '20px';
      ripple.style.height = '20px';

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add CSS for ripple animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    .btn {
      position: relative;
      overflow: hidden;
    }
  `;
  document.head.appendChild(style);

  // Add floating animation to visual card
  const visualCard = document.querySelector('.visual-card');
  if (visualCard) {
    let floatDirection = 1;
    setInterval(() => {
      const currentTransform = visualCard.style.transform || 'translateY(0px)';
      const currentY = parseFloat(currentTransform.match(/translateY\(([^)]+)px\)/)?.[1] || 0);
      const newY = currentY + (floatDirection * 0.5);
      if (newY > 5) floatDirection = -1;
      if (newY < -5) floatDirection = 1;
      visualCard.style.transform = `translateY(${newY}px)`;
    }, 50);
  }

  // Add typing effect to hero title
  const heroTitle = document.querySelector('.hero-content h1');
  if (heroTitle && currentPage === "index.html") {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    const typeWriter = () => {
      if (i < originalText.length) {
        heroTitle.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    };
    setTimeout(typeWriter, 1000);
  }

  // Add particle effect to background (subtle)
  const createParticles = () => {
    const particlesContainer = document.createElement('div');
    particlesContainer.style.position = 'fixed';
    particlesContainer.style.top = '0';
    particlesContainer.style.left = '0';
    particlesContainer.style.width = '100%';
    particlesContainer.style.height = '100%';
    particlesContainer.style.pointerEvents = 'none';
    particlesContainer.style.zIndex = '-1';
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = Math.random() * 3 + 'px';
      particle.style.height = particle.style.width;
      particle.style.background = `rgba(${59 + Math.random() * 100}, ${130 + Math.random() * 50}, ${246 + Math.random() * 10}, ${Math.random() * 0.3})`;
      particle.style.borderRadius = '50%';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animation = `float ${Math.random() * 10 + 15}s linear infinite`;
      particlesContainer.appendChild(particle);
    }

    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
      @keyframes float {
        from { transform: translateY(100vh) rotate(0deg); }
        to { transform: translateY(-100px) rotate(360deg); }
      }
    `;
    document.head.appendChild(particleStyle);
  };

  // Only add particles on dashboard page
  if (currentPage === "index.html") {
    createParticles();
  }

  // Add smooth reveal animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements for reveal animation
  const revealElements = document.querySelectorAll('.description-item, .gallery-card, .profile-card');
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Add magnetic effect to gallery cards
  const magneticCards = document.querySelectorAll('.gallery-card');
  magneticCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });

  // Enhanced modal animations
  const originalOpenDetails = openDetails;
  openDetails = function(profile) {
    originalOpenDetails(profile);

    // Add entrance animation to modal content
    const modalContent = document.querySelector('.modal-panel');
    if (modalContent) {
      modalContent.style.animation = 'none';
      setTimeout(() => {
        modalContent.style.animation = 'modalSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards';
      }, 10);
    }
  };

  // Add loading state to search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimeout);
      this.style.background = 'linear-gradient(135deg, #0f172a, #1e293b)';
      searchTimeout = setTimeout(() => {
        this.style.background = 'linear-gradient(135deg, #0f172a, #1e293b)';
        renderProfiles();
      }, 300);
    });
  }

  // Add pulse effect to active navigation
  const currentNavLink = Array.from(navLinks).find(link => {
    const href = link.getAttribute('href');
    return href && (href.includes(currentPage) || (currentPage === "index.html" && href.includes("index")));
  });
  if (currentNavLink) {
    currentNavLink.style.animation = 'pulse 2s infinite';
  }

  // Add CSS for pulse animation
  const pulseStyle = document.createElement('style');
  pulseStyle.textContent = `
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
      70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
      100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
    }
  `;
  document.head.appendChild(pulseStyle);
});

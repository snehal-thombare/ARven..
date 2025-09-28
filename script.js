// Set footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form handler
function handleSubmit() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!name || !email) {
    alert('Please fill name and email');
    return;
  }
  alert(`Thanks ${name}, your message is prepared!`);
  document.querySelector('form').reset();
}
function openQR() {
  document.getElementById("qrOverlay").classList.add("active");
}

function closeQR() {
  document.getElementById("qrOverlay").classList.remove("active");
}
// Toggle the replicas options when clicking the card
document.getElementById('replicas-card').addEventListener('click', function(e) {
  // Prevent triggering if a button inside is clicked
  if(e.target.tagName === 'BUTTON') return;

  const options = document.getElementById('replicas-options');
  options.style.display = options.style.display === 'block' ? 'none' : 'block';
});

// Function to show selected 3D model
function showModel(model) {
  const container = document.getElementById('model-container');
  let iframeHTML = '';

  if(model === 'konark') {
    iframeHTML = `
      <iframe
        title="Sun Temple Konark by moniln"
        src="https://sketchfab.com/models/6cc905be2ae34e8091eb1eaa84a17738/embed"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        mozallowfullscreen="true"
        webkitallowfullscreen="true">
      </iframe>
    `;
  } else if(model === 'barabati') {
    iframeHTML = `
      <iframe 
        title="Barabati Fort 3D Model"
        src="https://sketchfab.com/models/be4432b8b18b451eb9081e959e348e6e/embed?autospin=0.2&autostart=1&ui_controls=1&ui_stop=0"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        allowfullscreen>
      </iframe>
    `;
  }

  container.innerHTML = iframeHTML;
}
function openModel(model) {
  const overlay = document.getElementById('model-overlay');
  const container = document.getElementById('overlay-container');
  let iframeHTML = '';

  if(model === 'konark') {
    iframeHTML = `
      <iframe
        title="Sun Temple Konark"
        src="https://sketchfab.com/models/6cc905be2ae34e8091eb1eaa84a17738/embed"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        mozallowfullscreen="true"
        webkitallowfullscreen="true">
      </iframe>
    `;
  } else if(model === 'barabati') {
    iframeHTML = `
      <iframe
        title="Barabati Fort"
        src="https://sketchfab.com/models/be4432b8b18b451eb9081e959e348e6e/embed?autospin=0.2&autostart=1&ui_controls=1&ui_stop=0"
        frameborder="0"
        allow="autoplay; fullscreen; vr"
        allowfullscreen>
      </iframe>
    `;
  }

  container.innerHTML = iframeHTML;
  overlay.classList.add('active');
}

function closeModel() {
  const overlay = document.getElementById('model-overlay');
  const container = document.getElementById('overlay-container');
  overlay.classList.remove('active');
  container.innerHTML = ''; // remove iframe to stop 3D model
}

// Location Based Heritage map
function openMap() {
  document.getElementById('map-overlay').classList.add('active');
}

function closeMap() {
  document.getElementById('map-overlay').classList.remove('active');
}

// Add click listener to the feature card
document.querySelectorAll('.card').forEach(card => {
  if(card.querySelector('h4')?.textContent.includes('Location Based Heritage')) {
    card.addEventListener('click', openMap);
  }
});
// Open & close Virtual Tour overlay
function openVirtualTour() {
  document.getElementById("virtual-tour-overlay").classList.add("active");
}

function closeVirtualTour() {
  document.getElementById("virtual-tour-overlay").classList.remove("active");
}

// Attach click listener to the Virtual Tour card
document.getElementById("virtual-tour-card").addEventListener("click", openVirtualTour);
// Toggle Immersive Virtual Tour section
document.getElementById("virtual-tour-card").addEventListener("click", function() {
  const options = document.getElementById("virtual-tour-options");
  if (options.style.display === "none" || options.style.display === "") {
    options.style.display = "block";
    options.scrollIntoView({behavior: "smooth"});
  } else {
    options.style.display = "none";
  }
});
function toggleLaws() {
  const laws = document.getElementById("heritage-laws");
  const btn = document.querySelector("#heritage-law-card button");

  if (laws.style.display === "none") {
    laws.style.display = "block";
    btn.innerText = "Hide Heritage Laws";
  } else {
    laws.style.display = "none";
    btn.innerText = "Show Heritage Laws";
  }
}
function showLaws() {
  const laws = document.getElementById("heritage-laws");
  if (laws.style.display === "none") {
    laws.style.display = "block";

    // Animate each law-card appearing one by one
    const lawCards = laws.querySelectorAll(".law-card");
    lawCards.forEach((card, index) => {
      card.style.opacity = "0";
      setTimeout(() => {
        card.style.transition = "opacity 0.6s ease";
        card.style.opacity = "1";
      }, index * 400); // staggered delay
    });
  }
}
function toggleLaws() {
  const laws = document.getElementById("heritage-laws");
  const lawCards = laws.querySelectorAll(".law-card");

  if (laws.style.display === "none" || laws.style.display === "") {
    // Show laws with staggered animation
    laws.style.display = "block";
    lawCards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("show");
      }, index * 400);
    });
  } else {
    // Hide laws
    lawCards.forEach(card => card.classList.remove("show"));
    setTimeout(() => {
      laws.style.display = "none";
    }, 400);
  }
}
function openStory() {
  const iframe = document.getElementById('story-3d-model');
  // Load Barabati Fort with auto-rotation
  iframe.src = "https://sketchfab.com/models/be4432b8b18b451eb9081e959e348e6e/embed?autospin=1&autospin-speed=2&autostart=1";
  document.getElementById('storytelling-overlay').classList.add('active');
}

function closeStory() {
  document.getElementById('storytelling-overlay').classList.remove('active');
}

// Attach click listener to the storytelling card
document.getElementById('storytelling-card').addEventListener('click', openStory);




// Toggle User-Generated Data form
document.getElementById('user-data-card').addEventListener('click', function(e){
    const form = document.getElementById('user-data-form');
    // prevent toggling if clicking inside form elements
    if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON') return;
    form.style.display = form.style.display === 'block' ? 'none' : 'block';
});

// Handle form submission
document.getElementById('ugc-form').addEventListener('submit', function(e){
    e.preventDefault();
    
    const imageInput = document.getElementById('ugc-image');
    const textInput = document.getElementById('ugc-text').value.trim();
    
    if(!imageInput.files[0] || !textInput){
        alert("Please upload an image and enter description.");
        return;
    }

    // For now, just alert
    alert(`Image uploaded: ${imageInput.files[0].name}\nDescription: ${textInput}`);
    
    // Reset form
    this.reset();
});
// Open Quiz
document.querySelector("#features .fa-gamepad").parentElement.onclick = function() {
  document.getElementById("quiz-overlay").classList.add("active");
};

// Close Quiz
function closeQuiz() {
  document.getElementById("quiz-overlay").classList.remove("active");
}

// Quiz Logic
document.getElementById("quiz-form").addEventListener("submit", function(e) {
  e.preventDefault();
  let score = 0;

  const answers = {
    q1: "odisha",
    q2: "ganga",
    q3: "moat"
  };

  Object.keys(answers).forEach(q => {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    if (selected && selected.value === answers[q]) score++;
  });

  const resultBox = document.getElementById("quiz-result");
  resultBox.innerHTML = `🎉 You scored ${score} / 3`;
  resultBox.style.color = score === 3 ? "var(--neon)" : "orange";
});
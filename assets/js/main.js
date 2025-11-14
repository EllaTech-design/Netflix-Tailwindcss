// Slider Feauture Responsiveness for Movies
const slider = document.querySelector('.slider-features');
const prev = document.querySelector('.pre-btn');
const next = document.querySelector('.nxt-btn');

prev.style.display = 'none'; 

slider.addEventListener('scroll', () => {
  const scrollLeft = slider.scrollLeft;
  const scrollWidth = slider.scrollWidth - slider.offsetWidth;

  prev.style.display = scrollLeft <= 0 ? 'none' : 'block';
  next.style.display = scrollLeft >= scrollWidth - 1 ? 'none' : 'block';
  
});

// Sign In Button
const signInButton = document.getElementById('sign-in-button');
signInButton.addEventListener('click', () => {
  window.location.href = 'https://www.netflix.com/ng/login'
});


/*-------Movie Section-----*/ 
// Movie Data
const movies = {
  1: {
    title: "Farmer's Bride",
    year: 2024,
    rating: "18+",
    type: "Movies",
    genres: ["Dramas"],
    image:  "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABa9jyqPxt1ReqwaEe4kqWzdcQtaM2j3-lO5ACgmc09mSB3UhrBWm2yDjiiWSqlrcxkpnqemur-AMnNaJz7aqhaPszieiNv2de0s.webp?r=37b",
    desc: "The unhappy young wife of a wealthy older farmer falls for his nephew, and begins an affair that spirals out of control - and has deadly consequences.",
  },
  2: {
    title: "The Witcher",
    year: 2025,
    rating: "18+",
    type: "Show",
    genres: ["Action", "Fantasy", "Adventure", "Dramas"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABS6j7tQZo3KGJ95ID4FHN8E_uruGIv2uOzdB4uwf57gPdosOKSDqHV66pTs4RYT3TTrF5VdcXWFU_gmGRvS6L2u2T6OyasUUfCbzfdPaI4j4s5eNTJpGBzxU1LENysUj91WG.webp?r=0af",
    desc: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
  },
  3: {
    title: "Spartacus",
    year: 2013,
    rating: "18+",
    type: "Show",
    genres: ["Action","Dramas"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABRhXYz6nEDuOu62ZW8Jtino8FqK4P2jHo8WkvOxlwBFhE7KxahPetYoZRGLMDX18ReYCK1OW34OwDlBZt5zQKeqhKz-izcXdBzg.webp?r=b32",
    desc: "A Thracian man is condemned to a brutal death in the arena, only to outlast his executioners and be reborn as the enslaved gladiator Spartacus.",
  },
  4: {
    title: "Thinline",
    year: 2024,
    rating: "18+",
    type: "Movie",
    genres: ["Dramas"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABbHKEwBmuKEtXS8MRNDZ_4EPw1cuzLq65Yffs4pXIMYWE_8xB5dm9MG2bn6vW0LfK41l2ozsfSwZRaDWHUc2AXa96vLoYwZE20g.webp?r=77d",
    desc: "A respected pastor's secret affair with a sex worker spirals into a nightmare when she is found dead and he becomes the prime suspect in her murder.",
  },
  5: {
    title: "The Waiter",
    year: 2024,
    rating: "16+",
    type: "Movie",
    genres: ["Comedies", "Action"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABXmeSZoSv-TZpdM55oh2X31G4oJpmMAFabz7A6Cz-fHMonAEzImA5BKlh0pO7Ea-c_XBDhCNRHf7zLybzKUzJchd2W93jFQzJmA.webp?r=903",
    desc: "When the political event where he's working becomes a hostage situation, a waiter must use his street smarts to stay alive in this action comedy caper.",
  },
  6: {
    title: "Frankenstein",
    year: 2025,
    rating: "18+",
    type: "Movie",
    genres: ["Horror", "Sci-Fi"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABXS9ktMpgkSECWpUPJMds7bt4-T9DQX3-SvQq2vG6fHbb8QcRaazw673JrWhvam2pB-_ixpAhCTo2CgE0eA0H8ttfPJKqzB7WoHDR5YWKjd4FthVuPI3WhgYHCws146iQhNb.webp?r=8f8",
    desc: "Oscar winner Guillermo del Toro reimagines Mary Shelley's classic tale of a brilliant scientist and the creature his monstrous ambition brings to life.",
  },
  7: {
    title: "To Kill a Monkey",
    year: 2025,
    rating: "16+",
    type: "Show",
    genres: ["Thrillers", "Dramas"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABeHe_OVl4W4DQgkehewW4FGi9I-nuXzGKPPY5XEWYrRcsavKtEh5kvz_zvLWO8mxDqsQJaSeDV-GFCzFwLIhjv2UFXoBz_13LSY.webp?r=43f",
    desc: "Enticed into the lucrative world of cybercrime, a struggling father faces a moral minefield where every choice leads him to greater compromises.",
  },
  8: {
    title: "Bad Influencer",
    year: 2025,
    rating: "16+",
    type: "Show",
    genres: ["Dramas"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABT0PkiX_MvhvZKP9vabMlLQxPaOOVzO6XCuS5ZWkV8Oq2Z5m66Zq0yXuZAnBAv3hZjRfZ-XjcOSQQegaTH-cSv9SSiAotUxLZ2toZc4QdAbR8DEimNWrc9z0z07pKSbzyu2Y.webp?r=d77",
    desc: "A single mother — and luxury bag counterfeiter — finds herself teaming up with a self-obsessed influencer to sell her bags and scrape her way out of debt.",
  },
  9: {
    title: "A HOUSE OF DYNAMITE",
    year: 2025,
    rating: "16+",
    type: "Movie",
    genres: ["Thrillers","Dramas"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABUtD-rrDsG3C9swGlvObw8FTpYmZYSjVs43mEEj8_aCviufIN6XJ490N4yLzTCWf_XRLuCqt3Vtqxp1OBAszJkNXFyy7g8Rr5JrTepWmb0cwGWMAn6e8z7qxrFxrV3YQ_cRh.webp?r=bc4",
    desc: "When a single, unattributed missile is launched at the United States, a race begins to determine who is responsible and how to respond.",
  },
  10: {
    title: "Beauty in Black",
    year: 2025,
    rating: "18+",
    type: "Show",
    genres: ["Dramas"],
    image: "https://occ-0-4616-32.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABSkTqcl4espfr1T2MXY7IPThx8Lsy5TE1CbaqoU2ZDRSBX2rQP7RxEx12O9hfeCx9ARtKpdvyyqkWYhNUbu8VesRfxegOyckS0a083oNizun0WxObhFM4qSMGFxBivs1XlQd.webp?r=553",
    desc: "An exotic dancer's fate takes a turn when she crosses paths with the dysfunctional family behind a cosmetics dynasty and a devious trafficking scheme.",
  },
  }

  //open Modal in the Movie data
  function openModal(id) {
    const movie = movies[id];
    document.getElementById("modalTitle").innerText = movie.title;
    document.getElementById("modalImage").src = movie.image;
    document.getElementById("modalDesc").innerText = movie.desc;

    const tagContainer = document.getElementById("modalTags");
    tagContainer.innerHTML = "";

    const tags =[
      movie.year,
      movie.rating,
      movie.type,
      movie.genres,
    ];
    tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "bg-gray-700 px-2 py-1 rounded text-sm";
     span.textContent = tag;
     tagContainer.appendChild(span);
    });

    document.getElementById("movieModal").classList.remove("hidden");
  }

  //close modal i the movie data
  function closeModal() {
    document.getElementById("movieModal").classList.add("hidden");
  }

/* question section*/
  const listShows = document.querySelectorAll('.list-show');

listShows.forEach((listShow) => {
  listShow.addEventListener('click', () => {
    const answer = listShow.nextElementSibling;
    const plusIcon = listShow.querySelector('.plus-icon');
    const timesIcon = listShow.querySelector('.times-icon');

    // Hide all other answers and show plus icon
    listShows.forEach((otherListShow) => {
      if (otherListShow !== listShow) {
        otherListShow.nextElementSibling.classList.add('hidden');
        otherListShow.querySelector('.plus-icon').classList.remove('hidden');
        otherListShow.querySelector('.times-icon').classList.add('hidden');
      }
    });

    // Toggle the current answer and icon
    answer.classList.toggle('hidden');
    plusIcon.classList.toggle('hidden');
    timesIcon.classList.toggle('hidden');
  });
});


/*-----------Language Secetor-------*/
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
const selectedLang = document.getElementById('selectedLang');

langBtn.addEventListener('click',() => {
  langMenu.classList.toggle('hidden');
});

function setLanguage(lang) {
  selectedLang.textContent = lang;
  langMenu.classList.add('hidden');
}

document.addEventListener('click', (e) => {
  if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
    langMenu.classList.add('hidden');
  }
});


//Collapse learn more details 
document.getElementById("learn-more").addEventListener("click", function(event) {
  event.preventDefault();
  document.getElementById("more-info").style.display = "block";
  document.getElementById("learn-more").style.display = "none";
});

/*----------- Footer Scroll Up-----------*/
  const scrollUp = () => {
  const scrollUpBtn = document.getElementById("scroll-up");

 
   if(this.scrollY >=250) {
    scrollUpBtn.classList.remove("opacity-0", "pointer-events-none");
     scrollUpBtn.classList.remove(".-bottom-1/2")
     scrollUpBtn.classList.add("bottom-4")
  } 
  else {
     scrollUpBtn.classList.add(".-bottom-1/2")
     scrollUpBtn.classList.remove("bottom-4")
  } 
}
window.addEventListener("scroll", scrollUp)





/*------Get Started Buttons------*/
function makeButtonInteractive(buttonId, redirectUrl) {
  const btn = document.getElementById(buttonId);
  if (!btn) return; // skip if not found

  btn.addEventListener("click", () => {
    // Get current button size before changing it
    const { width, height } = btn.getBoundingClientRect();
    btn.style.width = "fixed";
    btn.style.height = "fixed";

    // Disable button and style
    btn.disabled = true;
    btn.style.opacity = "0.8";
    btn.style.cursor = "not-allowed";
    btn.style.display = "flex";
    btn.style.alignItems = "center";
    btn.style.justifyContent = "center";

    // Keep padding same (optional)
    btn.style.paddingInline = "80px";

    // Replace button content with centered spinner
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-xl"></i>';

    // Redirect after short delay
    setTimeout(() => {
      window.location.href = redirectUrl;
    }, 2000);
  });
}

// Apply interaction to each button
makeButtonInteractive("sign-in", "https://www.netflix.com/signup/password?locale=en-NG");   // first button
makeButtonInteractive("sign-in-2", "https://www.netflix.com/signup/password?locale=en-NG"); // second button
makeButtonInteractive("sign-in-3","https://www.netflix.com/signup/registration?previousMode=welcome&locale=en-NG"); // thrid button
makeButtonInteractive("scroll-up", "https://www.netflix.com/signup/registration?previousMode=welcome&locale=en-NG"); // fourth button
// oneko.js: https://github.com/adryd325/oneko.js

(async function oneko() {
  const nekoEl = document.createElement("div");
  let nekoPosX = 32,
    nekoPosY = 32,
    mousePosX = 0,
    mousePosY = 0,
    frameCount = 0,
    idleTime = 0,
    idleAnimation = null,
    idleAnimationFrame = 0,
    forceSleep = false,
    grabbing = false,
    grabStop = true,
    nudge = false,
    kuroNeko = false,
    variant = "classic";

  // Make forceSleep globally accessible for rocket animation
  window.onekoForceSleep = function() {
    return forceSleep;
  };

  function parseLocalStorage(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(`oneko:${key}`));
      return typeof value === typeof fallback ? value : fallback;
    } catch (e) {
      console.error(e);
      return fallback;
    }
  }

  const nekoSpeed = 10,
    variants = [
      ["classic", "Classic"],
      ["dog", "Dog"],
      ["tora", "Tora"],
      ["maia", "Maia (maia.crimew.gay)"],
      ["vaporwave", "Vaporwave (nya.rest)"],
    ],
    spriteSets = {
      idle: [[-3, -3]],
      alert: [[-7, -3]],
      scratchSelf: [
        [-5, 0],
        [-6, 0],
        [-7, 0],
      ],
      scratchWallN: [
        [0, 0],
        [0, -1],
      ],
      scratchWallS: [
        [-7, -1],
        [-6, -2],
      ],
      scratchWallE: [
        [-2, -2],
        [-2, -3],
      ],
      scratchWallW: [
        [-4, 0],
        [-4, -1],
      ],
      tired: [[-3, -2]],
      sleeping: [
        [-2, 0],
        [-2, -1],
      ],
      N: [
        [-1, -2],
        [-1, -3],
      ],
      NE: [
        [0, -2],
        [0, -3],
      ],
      E: [
        [-3, 0],
        [-3, -1],
      ],
      SE: [
        [-5, -1],
        [-5, -2],
      ],
      S: [
        [-6, -3],
        [-7, -2],
      ],
      SW: [
        [-5, -3],
        [-6, -1],
      ],
      W: [
        [-4, -2],
        [-4, -3],
      ],
      NW: [
        [-1, 0],
        [-1, -1],
      ],
    };

  function sleep() {
    forceSleep = !forceSleep;
    nudge = false;
    localStorage.setItem("oneko:forceSleep", forceSleep);
    if (!forceSleep) {
      resetIdleAnimation();
    }
  }

  function create(onekoStartPos = {}) {
    // Remove any existing oneko instance
    removeOnekoCat()
    
    variant = parseLocalStorage("variant", "classic");
    kuroNeko = parseLocalStorage("kuroneko", false);

    if (!variants.some((v) => v[0] === variant)) {
      variant = "classic";
    }

    nekoEl.id = "oneko";
    nekoEl.style.width = "32px";
    nekoEl.style.height = "32px";
    nekoEl.style.position = "absolute";
    // nekoEl.style.pointerEvents = "none";
    nekoEl.style.backgroundImage = `url('https://raw.githubusercontent.com/kyrie25/spicetify-oneko/main/assets/oneko/oneko-${variant}.gif')`;
    nekoEl.style.imageRendering = "pixelated";
    nekoEl.style.filter = kuroNeko ? "invert(100%)" : "none";
    nekoEl.style.zIndex = "99";
    
    // Ensure parent for absolute positioning
    parent = document.querySelector('.content-container');
    if (parent.style.position === '' || parent.style.position === 'static') {
      parent.style.position = 'relative';
    }
    // Set initial spawn just after the name in profile-info if visible

    if (Object.keys(onekoStartPos).length > 0) {
      // contentscroll = document.getElementById('content-scroll');
      nekoPosX = onekoStartPos.x || 32;
      nekoPosY = onekoStartPos.y || 32; 
    }
    else{
    const profileInfo = document.getElementById('profile-info');
    if (profileInfo && window.getComputedStyle(profileInfo).display !== 'none') {
      const nameEl = profileInfo.querySelector('.name span');
      if (nameEl) {
        // calculate relative to parent container
        const parentRect = parent.getBoundingClientRect();
        const nameRect = nameEl.getBoundingClientRect();
        nekoPosX = nameRect.right - parentRect.left - 16;
        nekoPosY = nameRect.top - parentRect.top + nameRect.height / 2 + 10;
      } else {
        // fallback to block edge
        nekoPosX = profileInfo.offsetLeft + profileInfo.offsetWidth;
        nekoPosY = profileInfo.offsetTop + profileInfo.offsetHeight / 2;
      }
    }
  }
    // Position the cat
    nekoEl.style.left = `${nekoPosX + 16}px`;
    nekoEl.style.top = `${nekoPosY - 16}px`;
    parent.appendChild(nekoEl);

    window.addEventListener("mousemove", (e) => {
      if (forceSleep) return;
      // Calculate pointer position relative to terminal container
      // const container = document.getElementById('terminal');
      const container = document.querySelector('.content-container');
      if (container) {
        const rect = container.getBoundingClientRect();
        // include scroll offsets so coords match content scroll
        mousePosX = e.clientX - rect.left + container.scrollLeft;
        mousePosY = e.clientY - rect.top + container.scrollTop;
      } else {
        // page scroll offsets for full document
        mousePosX = e.clientX + window.scrollX;
        mousePosY = e.clientY + window.scrollY;
      }
    });

    // Handle dragging of the cat
    nekoEl.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      grabbing = true;
      let startX = e.clientX;
      let startY = e.clientY;
      let startNekoX = nekoPosX;
      let startNekoY = nekoPosY;
      let grabInterval;

      const mousemove = (e) => {
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        const absDeltaX = Math.abs(deltaX);
        const absDeltaY = Math.abs(deltaY);

        // Scratch in the opposite direction of the drag
        if (absDeltaX > absDeltaY && absDeltaX > 10) {
          setSprite(deltaX > 0 ? "scratchWallW" : "scratchWallE", frameCount);
        } else if (absDeltaY > absDeltaX && absDeltaY > 10) {
          setSprite(deltaY > 0 ? "scratchWallN" : "scratchWallS", frameCount);
        }

        if (grabStop || absDeltaX > 10 || absDeltaY > 10 || Math.sqrt(deltaX ** 2 + deltaY ** 2) > 10) {
          grabStop = false;
          clearTimeout(grabInterval);
          grabInterval = setTimeout(() => {
            grabStop = true;
            nudge = false;
            startX = e.clientX;
            startY = e.clientY;
            startNekoX = nekoPosX;
            startNekoY = nekoPosY;
          }, 150);
        }

        nekoPosX = startNekoX + e.clientX - startX;
        nekoPosY = startNekoY + e.clientY - startY;
        nekoEl.style.left = `${nekoPosX - 16}px`;
        nekoEl.style.top = `${nekoPosY - 16}px`;
      };

      const mouseup = () => {
        grabbing = false;
        nudge = true;
        resetIdleAnimation();
        window.removeEventListener("mousemove", mousemove);
        window.removeEventListener("mouseup", mouseup);
      };

      window.addEventListener("mousemove", mousemove);
      window.addEventListener("mouseup", mouseup);
    });

    nekoEl.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      kuroNeko = !kuroNeko;
      localStorage.setItem("oneko:kuroneko", kuroNeko);
      nekoEl.style.filter = kuroNeko ? "invert(100%)" : "none";
    });

    // Single click: wake if sleeping
    nekoEl.addEventListener("click", (e) => {
      if (forceSleep) {
        sleep();
      }
    });
    // Double click: sleep if awake
    nekoEl.addEventListener("dblclick", (e) => {
      if (!forceSleep) {
        sleep();
      }
    });

    window.onekoInterval = setInterval(frame, 100);
  }

  function getSprite(name, frame) {
    return spriteSets[name][frame % spriteSets[name].length];
  }

  function setSprite(name, frame) {
    const sprite = getSprite(name, frame);
    nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
  }

  function resetIdleAnimation() {
    idleAnimation = null;
    idleAnimationFrame = 0;
  }

  function idle() {
    idleTime += 1;

    // every ~ 20 seconds
    if (idleTime > 10 && Math.floor(Math.random() * 200) == 0 && idleAnimation == null) {
      let avalibleIdleAnimations = ["sleeping", "scratchSelf"];
      const container = document.getElementById('terminal');
      const containerWidth = container ? container.clientWidth : window.innerWidth;
      const containerHeight = container ? container.clientHeight : window.innerHeight;
      
      if (nekoPosX < 32) {
        avalibleIdleAnimations.push("scratchWallW");
      }
      if (nekoPosY < 32) {
        avalibleIdleAnimations.push("scratchWallN");
      }
      if (nekoPosX > containerWidth - 32) {
        avalibleIdleAnimations.push("scratchWallE");
      }
      if (nekoPosY > containerHeight - 32) {
        avalibleIdleAnimations.push("scratchWallS");
      }
      idleAnimation = avalibleIdleAnimations[Math.floor(Math.random() * avalibleIdleAnimations.length)];
    }

    if (forceSleep) {
      avalibleIdleAnimations = ["sleeping"];
      idleAnimation = "sleeping";
    }

    switch (idleAnimation) {
      case "sleeping":
        if (idleAnimationFrame < 8 && nudge && forceSleep) {
          setSprite("idle", 0);
          break;
        } else if (nudge) {
          nudge = false;
          resetIdleAnimation();
        }
        if (idleAnimationFrame < 8) {
          setSprite("tired", 0);
          break;
        }
        setSprite("sleeping", Math.floor(idleAnimationFrame / 4));
        if (idleAnimationFrame > 192 && !forceSleep) {
          resetIdleAnimation();
        }
        break;
      case "scratchWallN":
      case "scratchWallS":
      case "scratchWallE":
      case "scratchWallW":
      case "scratchSelf":
        setSprite(idleAnimation, idleAnimationFrame);
        if (idleAnimationFrame > 9) {
          resetIdleAnimation();
        }
        break;
      default:
        setSprite("idle", 0);
        return;
    }
    idleAnimationFrame += 1;
  }

  function frame() {
    frameCount += 1;

    if (grabbing) {
      grabStop && setSprite("alert", 0);
      return;
    }

    const diffX = nekoPosX - mousePosX;
    const diffY = nekoPosY - mousePosY;
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

    if ((distance < nekoSpeed || distance < 48) && !forceSleep) {
      idle();
      return;
    }

    if (forceSleep) {
      idle();
      return;
    }

    idleAnimation = null;
    idleAnimationFrame = 0;

    if (idleTime > 1) {
      setSprite("alert", 0);
      // count down after being alerted before moving
      idleTime = Math.min(idleTime, 7);
      idleTime -= 1;
      return;
    }

    direction = diffY / distance > 0.5 ? "N" : "";
    direction += diffY / distance < -0.5 ? "S" : "";
    direction += diffX / distance > 0.5 ? "W" : "";
    direction += diffX / distance < -0.5 ? "E" : "";
    setSprite(direction, frameCount);

    nekoPosX -= (diffX / distance) * nekoSpeed;
    nekoPosY -= (diffY / distance) * nekoSpeed;

    // Constrain within terminal container bounds (including scroll extents), or entire page scroll extents
    const container = document.getElementById('terminal');
    if (container) {
      const minX = container.scrollLeft + 16;
      const minY = container.scrollTop + 16;
      const maxX = container.scrollWidth - 16;
      const maxY = container.scrollHeight - 16;
      nekoPosX = Math.min(Math.max(minX, nekoPosX), maxX);
      nekoPosY = Math.min(Math.max(minY, nekoPosY), maxY);
    } else {
      const minX = window.scrollX + 16;
      const minY = window.scrollY + 16;
      const maxX = document.documentElement.scrollWidth - 16;
      const maxY = document.documentElement.scrollHeight - 16;
      nekoPosX = Math.min(Math.max(minX, nekoPosX), maxX);
      nekoPosY = Math.min(Math.max(minY, nekoPosY), maxY);
    }

    nekoEl.style.left = `${nekoPosX - 16}px`;
    nekoEl.style.top = `${nekoPosY - 16}px`;
  }

  // Expose method to show the cat after profile-info animation completes
  window.showOnekoCat = function(startPos = {}) {

    forceSleep = false;
    if (Object.keys(startPos).length == 0) {
      sleep();
    }

    create(startPos);
    // start in sleeping state immediately after spawn
  };

  // Expose method to remove the oneko cat
  window.removeOnekoCat = function() {
    // Remove any existing oneko instance
    const existingNeko = document.getElementById("oneko");
    if (existingNeko) {
      existingNeko.remove();
    }
    
    // Clear any existing interval
    if (window.onekoInterval) {
      clearInterval(window.onekoInterval);
      window.onekoInterval = null;
    }
  };
})();

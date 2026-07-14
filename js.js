gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Flip);



const Sun = gsap.utils.toArray(".sun");
const state = Flip.getState(Sun);


let tl = gsap.timeline();

tl.fromTo(".a",
{
opacity: 0,
},
{
opacity: 1,
x:-1000,
duration:2,
stagger: 0.5,
ease: "slow",
})

Flip.to(state,
  { 
    duration:2, 
    opacity: 0, 
    rotate:720,
    ease: "power1.inOut", 
    delay: 4
  }
)
  .fromTo(
    ".text",
    {
      x: 1000,
    },
    {
      x: 0,
      duration: 1,
    })
  .fromTo(
    ".fon",
    {
      opacity: 0,
    },
    {
      opacity: 1,
      duration: 3,
    },
    "<"
  )

  .fromTo(
    ".i",
    {
      y: 10,
    },
    {
      y: 0,
    }
  );

let tl2 = gsap.timeline({ alpha: 0, repeat: -1, yoyo: true });

tl2.fromTo(
  ".phone3",
  {
    y: 10,
  },
  {
    y: 0,
    duration: 1,
  }
);

let tl3 = gsap.timeline({ repeat: -1, yoyo: true });

tl3.fromTo(
  ".i",
  {
    y: 0,
  },
  {
    y: 20,
    duration: 1,
  }
);

gsap.to(".foto1", {
  scrollTrigger: {
    trigger: ".foto1", // Элемент, который будет триггером
    start: "top 80%", // Когда триггер достигает 80% высоты окна
    end: "top 30%", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 400,
  duration: 1,
});

gsap.to(".TEXT", {
  scrollTrigger: {
    trigger: ".TEXT", // Элемент, который будет триггером
    start: "top 80%", // Когда триггер достигает 80% высоты окна
    end: "top 30%", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: -800,
  duration: 1,
});

gsap.to(".phone3", {
  scrollTrigger: {
    trigger: ".phone3", // Элемент, который будет триггером
    start: "top 500px", // Когда триггер достигает 80% высоты окна
    end: "top 30%", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: -900,
  duration: 2,
});

gsap.to(".i", {
  scrollTrigger: {
    trigger: ".i", // Элемент, который будет триггером
    start: "top 550px", // Когда триггер достигает 80% высоты окна
    end: "top 30%", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 2000,
  duration: 2,
  stagger: 0.1,
});

gsap.to(".t1", {
  scrollTrigger: {
    trigger: ".i", // Элемент, который будет триггером
    start: "top 550px", // Когда триггер достигает 80% высоты окна
    end: "top 30%", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 1000,
  duration: 2,
});

gsap.to(".p1", {
  scrollTrigger: {
    trigger: ".p1", // Элемент, который будет триггером
    start: "top 550px", // Когда триггер достигает 80% высоты окна
    end: "top 30%", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 1000,
  duration: 2,
  delay: 0.5,
});

gsap.to(".TEXT3", {
  scrollTrigger: {
    trigger: ".TEXT3", // Элемент, который будет триггером
    start: "top 1000px", // Когда триггер достигает 80% высоты окна
    end: "top 1500px", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 500,
  duration: 1,
});

gsap.to(".TEXT4", {
  scrollTrigger: {
    trigger: ".TEXT4", // Элемент, который будет триггером
    start: "top 1000px", // Когда триггер достигает 80% высоты окна
    end: "top 1500px", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 500,
  duration: 1,
});

gsap.to(".i1", {
  scrollTrigger: {
    trigger: ".i1", // Элемент, который будет триггером
    start: "top 1000px", // Когда триггер достигает 80% высоты окна
    end: "top 1500px", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 700,
  duration: 1,
});

gsap.to(".i2", {
  scrollTrigger: {
    trigger: ".i2", // Элемент, который будет триггером
    start: "top 1000px", // Когда триггер достигает 80% высоты окна
    end: "top 1500px", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: 300,
  duration: 1,
});

gsap.to(".i3", {
  scrollTrigger: {
    trigger: ".i3", // Элемент, который будет триггером
    start: "top 1000px", // Когда триггер достигает 80% высоты окна
    end: "top 1500px", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: -1000,
  duration: 1,
});

gsap.to(".i4", {
  scrollTrigger: {
    trigger: ".i4", // Элемент, который будет триггером
    start: "top 1000px", // Когда триггер достигает 80% высоты окна
    end: "top 1500px", // Когда триггер достигает 30%
    toggleActions: "play none none reverse", // Действия при прокрутке
  },
  x: -1000,
  duration: 1.5,
});

let tl4 = gsap.timeline({ repeat: -1, yoyo: true });

tl4.fromTo(
  ".i1",
  {
    y: 0,
  },
  {
    y: 20,
    duration: 1,
  }
);

let tl5 = gsap.timeline({ repeat: -1, yoyo: true });

tl5.fromTo(
  ".i2",
  {
    y: 0,
  },
  {
    y: 20,
    duration: 1,
  }
);
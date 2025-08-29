function page1Animation() {
  let tl = gsap.timeline();

  tl.from("nav h1, nav h4, nav button", {
    y: -40,
    duration: 0.7,
    delay: 1,
    opacity: 0,
    stagger: 0.2,
  });
  tl.from("nav h1 i", {
    x: 1500,
    duration: 2,
    rotate: 360,
  });

  tl.from(".center-part1 h1", {
    x: -300,
    duration: 0.7,
    opacity: 0,
    scrub: 5,
  });
  tl.from(
    ".center-part1 p",
    {
      x: -200,
      duration: 0.6,
      opacity: 0,
      scrub: 5,
    },
    "-=0.6"
  );
  tl.from(
    ".center-part1 button",
    {
      x: -200,
      duration: 0.6,
      opacity: 0,
      scrub: 5,
    },
    "-=0.6"
  );
  tl.from(
    ".center-part2 img",
    {
      x: 200,
      duration: 0.8,
      opacity: 0,
      scrub: 5,
    },
    "-=0.7"
  );
  tl.from(".section1bottom img", {
    opacity: 0,
    y: -50,
    duration: 0.8,
    stagger: 0.2,
    scrub: 5,
  });
}
page1Animation ();

let tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section2",
    scroller: "body",
    markers: false,
    start: "top 30%",
    end: "top 30%",
    scrub: 5,
    pin: true,
  }
})

tl2.from(".services h3", {
  scale: 0,
  opacity: 0,
  rotate: 720,
  duration: 15,
  scrub:5

})
tl2.from(".services p",{
  x:200,
  opacity:0,
  duration:8,
  scrub:3,

},"-=2")

tl2.from(".elem.line1.left",{
  x:-300,
  opacity:0,
  duration:8,
  scrub:5,

},"white")

tl2.from(".elem.line1.right",{
  x:300,
  opacity:0,
  duration:5,
  scrub:5,

},"black")

tl2.from(".elem.line2.left",{
  x:-300,
  opacity:0,
  duration:5,
  scrub:5,

},"black")

tl2.from(".elem.line2.right",{
  x:300,
  opacity:0,
  duration:8,
  scrub:5,

},"white")



let tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section3",
    scroller: "body",
    markers: false,
    start: "top 50%",
    end: "top 50%",
    scrub: 5,
    pin: true,
  }
})


tl3.from(".s3-left h2",{
  y:-300,
  opacity:0,
  duration:2,
  scrub:3
},"blue")

tl3.from(".s3-left p",{
  x:-300,
  opacity:0,
  duration:2,
  scrub:3
},"blue")

tl3.from(".s3-left .btn",{
  y:300,
  opacity:0,
  duration:1.8,
  scrub:5,
},"blue")


tl3.from(".s3-right img",{
  x: 350,
  opacity:0,
  duration: 1,
  scrub:3,
},"-=1")

gsap.from(".casestudy h3",{
  x:1600,
 duration:1,
 scrollTrigger:{
     trigger:".casestudy h3",
     scroller:"body",
     markers:false,
     start:"top 60%",
     end:"top 60%",
     scrub:5,
     pin:true,

 }

})



let tl4 = gsap.timeline({
  
  scrollTrigger: {
    trigger: ".section3bottom2",
    scroller: "body",
    markers: false,
    start: "top 90%",
    end: "top 90%",
    scrub: 5,
    pin: true,
  }
})


tl4.from(".section3bottom2 .last1",{
  y:300,
  duration:0.8,
  opacity:0,

},"rahul")
tl4.from(".section3bottom2 .last2",{
  y:300,
  duration:0.8,
  opacity:0,

},"rahul")
tl4.from(".section3bottom2 .last3",{
  y:300,
  duration:0.8,
  opacity:0,

},"rahul")

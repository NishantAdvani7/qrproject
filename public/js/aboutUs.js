let tm=gsap.timeline();
tm.from("#aboutComapny",{
    x:-200,
    display:"none",
    opacity:0,
    duration:2,
    delay:1
});

tm.from("#heading",{
    scale:0.8,
    duration:2,
    repeat:-1,
    yoyo:true
})

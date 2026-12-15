pal({k:"#402e27"})
const contour=(x,y,w,h,b)=>poly([x,y,x+w,y,x+w,y+h,x,y+h],{fill:"#ffffff00",ink:{c:"k",w:b,wobble:0.75,light:315}})
sprite("casement",{w:560,h:328,scale:2},
contour(17,6,526,15,5),contour(5,300,550,21,5),
...[42,527].map(x=>contour(x-16,21,16,278,5)),
...[174,275,474].map(x=>contour(x-9,30,9,269,4)),
...[112,199].map(y=>contour(50,y,222,8,4)))

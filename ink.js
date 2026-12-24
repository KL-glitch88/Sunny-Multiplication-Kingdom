// Match a single digit against original stroke templates. No network access.
// Explicit point pairs are easier to tune than font-dependent glyphs.
const glyphs=[
 [[5,0,2,1,0,5,1,9,5,10,9,8,10,3,8,0,5,0]],
 [[3,2,5,0,5,10],[5,0,5,10]],
 [[0,2,2,0,8,0,10,2,9,4,0,10,10,10]],
 [[0,1,5,0,9,1,9,3,5,5,9,6,10,8,7,10,1,9]],
 [[8,10,8,0,0,7,10,7],[1,0,0,6,10,6,null,7,0,7,10]],
 [[10,0,1,0,0,5,5,4,9,5,10,8,7,10,1,10,0,9]],
 [[9,0,5,0,1,3,0,7,2,10,7,10,10,8,9,5,5,4,0,6]],
 [[0,0,10,0,3,10]],
 [[5,5,1,3,2,0,8,0,9,3,5,5,0,7,2,10,8,10,10,7,5,5]],
 [[9,4,5,5,1,4,0,2,2,0,8,0,10,3,9,8,6,10,2,10],[9,4,5,5,1,4,0,2,2,0,8,0,9,3,9,10]]
]
function inkSample(c){
 const {width:w,height:h}=c
 const pixels=c.getContext('2d').getImageData(0,0,w,h).data
 let x0=w,x1=0,y0=h,y1=0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 if(pixels[(y*w+x)*4+3]>100){
 x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y0,y);y1=Math.max(y1,y)
 }}
 if(y1-y0<15)return null
 const out=document.createElement('canvas')
 out.width=out.height=14
 const ctx=out.getContext('2d')
 ctx.drawImage(c,x0,y0,x1-x0+1,y1-y0+1,1,1,12,12)
 return {ratio:(x1-x0)/(y1-y0),pixels:Array.from(ctx.getImageData(0,0,14,14).data).filter((_,i)=>i%4===3)}
}
const templates=glyphs.flatMap((variants,digit)=>variants.map(coords=>{
 const c=document.createElement('canvas')
 c.width=c.height=140
 const ctx=c.getContext('2d')
 ctx.lineCap=ctx.lineJoin='round'
 ctx.lineWidth=15
 ctx.beginPath()
 let move=true
 for(let i=0;i<coords.length;){
 if(coords[i]===null){i++;move=true;continue}
 ctx[move?'moveTo':'lineTo'](20+10*coords[i++],20+10*coords[i++])
 move=false
 }
 ctx.stroke()
 return {...inkSample(c),digit}
}))
function inkPredict(sample){
 if(!sample)return null
 if(sample.ratio<.32)return {digit:1}
 const cost=g=>sample.pixels.reduce((s,v,i)=>s+Math.abs(v-g.pixels[i]),0)+5000*Math.abs(sample.ratio-g.ratio)
 return templates.reduce((best,g)=>cost(g)<cost(best)?g:best)
}

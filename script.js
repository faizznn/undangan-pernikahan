document.getElementById("coupleName").innerHTML=`${weddingData.groom.name} & ${weddingData.bride.name}`;
document.getElementById("groomName").innerHTML=weddingData.groom.name;
document.getElementById("brideName").innerHTML=weddingData.bride.name;
document.getElementById("groomParent").innerHTML=`Putra dari ${weddingData.groom.father} & ${weddingData.groom.mother}`;
document.getElementById("brideParent").innerHTML=`Putri dari ${weddingData.bride.father} & ${weddingData.bride.mother}`;
document.getElementById("address").innerHTML=weddingData.address;
document.getElementById("mapsLink").href=weddingData.maps;
const target=new Date(weddingData.date).getTime();
setInterval(()=>{
const now=new Date().getTime();
const diff=target-now;
document.getElementById("days").innerHTML=Math.floor(diff/(1000*60*60*24));
document.getElementById("hours").innerHTML=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
document.getElementById("minutes").innerHTML=Math.floor((diff%(1000*60*60))/(1000*60));
document.getElementById("seconds").innerHTML=Math.floor((diff%(1000*60))/1000);
},1000);
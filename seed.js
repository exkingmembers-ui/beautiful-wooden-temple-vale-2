var SZ=[["12 inch",1],["18 inch",1.6],["24 inch",2.4],["30 inch",3.4],["36 inch",4.6]];
var RAW={
mandir:"Sheesham Home Mandir:1500,Teak Wall Mounted Mandir:1300,Carved Door Temple:2200,Mango Wood Drawer Mandir:1800,Pillar Dome Mandir:2600,Foldable Travel Mandir:700",
pooja:"Pooja Chowki:450,Aarti Thali Wooden:320,Agarbatti Stand:120,Diya Stand:260,Kumkum Box:180,Chandan Box:190,Pooja Samagri Tray:380,Bell Hanging Stand:420,Kalash Stand:280,Rehal Book Stand:350,Carved Ganesh Murti:650,Laddu Gopal Singhasan:390,Tulsi Pot Stand:540,Dhoop Holder:210,Mala Holder:230,Wooden Pooja Aasan:300,Panchpatra Stand:310,Jyot Stand:240,Prasad Bowl Set:340,Aarti Book Box:360",
decor:"Wall Shelf Floating:690,Key Holder Wall:380,Carved Jali Panel:1250,Wooden Wall Clock:890,Photo Frame Set:560,Flower Vase Wooden:420,Tea Light Holder:240,Elephant Showpiece:520,Name Plate Custom:750,Wooden Lamp Shade:980,Hanging Planter:430,Bookends Pair:480,Wall Hanging Om:460,Wooden Swing Jhula Small:1450,Coaster Set Of 6:320,Jewellery Box:810,Wooden Tray Large:540,Mirror Frame Carved:1320,Shoe Rack Small:1650,Side Table Round:1890",
kitchen:"Serving Spoon Set:260,Rolling Pin Belan:240,Chopping Board:420,Masala Dabba:760,Spice Rack:690,Bread Box:880,Salad Bowl Wooden:390,Cheese Board:560,Mortar And Pestle:480,Chai Tray:450,Roti Box:540,Thali Set Wooden:720,Dry Fruit Box:650,Tea Bag Holder:290,Bottle Stand:340",
gifts:"Wooden Puzzle Game:340,Pen Stand Desk:280,Visiting Card Holder:260,Mobile Stand:230,Chess Set Wooden:990,Ludo Board Wooden:760,Toy Truck Wooden:480,Kids Name Blocks:540,Rakhi Gift Box:620,Diwali Gift Hamper:1450,Wooden Magnet Set:190,Bookmark Carved:90,Tic Tac Toe:310,Wooden Birds Set:380,Keychain Custom:120"};
var WOOD=["Sheesham","Teak","Mango","Neem"];


var core=require('./core');
var TREND=["Sheesham Home Mandir (18 inch)","Teak Wall Mounted Mandir (12 inch)","Carved Door Temple (24 inch)","Pillar Dome Mandir (18 inch)","Foldable Travel Mandir (12 inch)","Pooja Chowki","Aarti Thali Wooden","Diya Stand","Tulsi Pot Stand","Diwali Gift Hamper"];
var FEAT=["Mango Wood Drawer Mandir (24 inch)","Carved Door Temple (36 inch)","Sheesham Home Mandir (30 inch)","Laddu Gopal Singhasan","Carved Ganesh Murti","Name Plate Custom","Rakhi Gift Box","Jewellery Box"];
var CUSTOM=[["Custom Size Mandir (Made to Order)",4500],["Custom Carved Temple (Your Design)",7500],["Custom Name Plate (Your Text)",650],["Custom Pooja Chowki (Your Size)",900],["Custom Wall Temple (Your Wall Size)",3500],["Corporate Gift Set (Bulk Order)",400]];
module.exports=function(){
 var P=[],id=0;
 function add(c,n,p,d,x){P.push(Object.assign({id:++id,c:c,n:n,p:p,d:d,img:"",hidden:false,trending:TREND.indexOf(n)>-1,featured:FEAT.indexOf(n)>-1,noReturn:false,madeToOrder:false,from:false},x||{}))}
 Object.keys(RAW).forEach(function(c){RAW[c].split(",").forEach(function(t,i){
  var a=t.split(":"),b=+a[1];
  if(c==="mandir")SZ.forEach(function(z,j){add(c,a[0]+" ("+z[0]+")",Math.round(b*z[1]/10)*10,"Handcrafted "+WOOD[(i+j)%4]+" wood · "+z[0]+" height",{madeToOrder:true,from:true})});
  else add(c,a[0],b,"Handcrafted in "+WOOD[i%4]+" wood · hand polished");
 })});
 CUSTOM.forEach(function(r,k){add("custom",r[0],r[1],"Made to order · final price size aur design ke hisaab se",{noReturn:true,madeToOrder:true,from:true,trending:k<1,featured:k<2})});
 var shop=core.defaults().shop;P.forEach(function(x){x.seo=core.seoFor(x,shop)});
 return P;
};

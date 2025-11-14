// Get elements
  const menuBtn = document.getElementById('menuBtn');
  const sideMenu = document.getElementById('sideMenu');
  const closeMenu = document.getElementById('closeMenu');
  const overlay = document.getElementById('overlay');
  let productbtn= document.getElementById('byproducts')
  let productbox= document.getElementById('productsbox')
  let brandsbox = document.getElementById('brandsbox')
  let brandsbtn= document.getElementById('bybrands')
 
 const quickViewButtons = document.querySelectorAll(".quickview-btn");




  // Open side menu
  menuBtn.addEventListener('click', () => {
    sideMenu.style.width = '250px';
    overlay.style.opacity = '1';
    overlay.style.visibility = 'visible';
  });

  // Close side menu
  function closeSidebar() {
    sideMenu.style.width = '0';
    overlay.style.opacity = '0';
    overlay.style.visibility = 'hidden';
  }

  // When user clicks × or outside the menu
  closeMenu.addEventListener('click', closeSidebar);



  
productbtn.addEventListener('click',()=>{
   productbox.style.display="block"
  })




 brandsbtn.addEventListener('click',()=>{
    brandsbox.style.display="block"
  })

 








$(document).ready(function(){


  $('#flower').click(function(){
    $('.item').fadeOut(300)
   $(".item[data-type='flower']").fadeIn(300)
  })

$('#perfume').click(function(){
   $('.item').fadeOut(300)
   $(".item[data-type='perfume']").fadeIn(300)
})
$('#watch').click(function(){
  $('.item').fadeOut(300)
  $(".item[data-type='watch']").fadeIn(300)
})
$('#bag').click(function(){
   $('.item').fadeOut(300)
   $(".item[data-type='bag']").fadeIn(300)
})
$('#productts').click(function(){
  $('.item').fadeIn(300)
productbox.style.display="none"
 brandsbox.style.display="none"



})
$('#toy').click(function(){
   $('.item').fadeOut(300)
   $(".item[data-type='toy']").fadeIn(300)
   
})
$('#hallmark').click(function(){
   $('.item').fadeOut(300)
   $(".item[data-filter='hallmark']").fadeIn(300)
   
})
$('#amazon').click(function(){
   $('.item').fadeOut(300)
   $(".item[data-filter='amazon']").fadeIn(300)
   
})
$('#azzaro').click(function(){
   $('.item').fadeOut(300)
   $(".item[data-filter='azzaro']").fadeIn(300)
   
})
$('#ddd').click(function(){
   $('#box1').toggle()
  
   
})
$('#dd2').click(function(){
   $('#box2').toggle()
  
   
})
$('#dd3').click(function(){
   $('#box3').toggle()
  
   
})
$('#dd4').click(function(){
   $('#box4').toggle()
  
   
})
$('#dd5').click(function(){
   $('#box5').toggle()
  
   
})
$('#dd6').click(function(){
   $('#box6').toggle()
  
   
})
$('#dd7').click(function(){
   $('#box7').toggle()
  
   
})
$('#dd8').click(function(){
   $('#box8').toggle()
  
   
})
$('#dd9').click(function(){
   $('#box9').toggle()
  
   
})
$('#dd10').click(function(){
   $('#box10').toggle()
  
   
})
$('#dd12').click(function(){
   $('#box12').toggle()
  
   
})
$('#dd13').click(function(){
   $('#box13').toggle()
  
   
})
$('#dd14').click(function(){
   $('#box14').toggle()
  
   
})
$('#dd15').click(function(){
   $('#box15').toggle()
  
   
})
$('#dd16').click(function(){
   $('#box16').toggle()
  
   
})
$('#dd17').click(function(){
   $('#box17').toggle()
  
   
})
$('#dd18').click(function(){
   $('#box18').toggle()
  
   
})
$('#dd19').click(function(){
   $('#box19').toggle()
  
   
})
$('#dd20').click(function(){
   $('#box20').toggle()
  
   
})
$('#dd21').click(function(){
   $('#box21').toggle()
  
   
})

})
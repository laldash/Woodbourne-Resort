
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Woodbourne Privilege Club</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Georgia,serif;background:#f8f6f0;color:#19392e}
nav{display:flex;justify-content:space-between;align-items:center;padding:22px 7%;background:#173b30;color:white;position:sticky;top:0;z-index:10}
.logo{font-size:21px;letter-spacing:2px;color:#d9bd80}
nav a{color:white;text-decoration:none;margin-left:22px;font-size:13px}
.hero{min-height:570px;background:linear-gradient(#102c2470,#102c2490),url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1800') center/cover;display:flex;align-items:center;padding:8%;color:white}
.hero h1{font-size:55px;max-width:650px;color:#f0d8a4;margin-bottom:20px}
.hero p{font-size:18px;line-height:1.7;max-width:550px}
.btn{display:inline-block;margin-top:25px;padding:14px 27px;background:#d6b777;color:#19392e;text-decoration:none;border:0;cursor:pointer;font-weight:bold}
section{padding:75px 8%}
.heading{text-align:center;font-size:35px;margin-bottom:18px}
.sub{text-align:center;color:#777;margin-bottom:40px;line-height:1.6}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:25px}
.card{background:white;padding:30px;border:1px solid #e5dcc7;box-shadow:0 5px 20px #00000008}
.card h3{font-size:25px;color:#a7864c;margin-bottom:15px}
.card p{line-height:1.7;color:#666}
.card ul{padding-left:20px;line-height:2;margin-top:15px;color:#555}
.gold{border-top:5px solid #c5a15b}
.diamond{border-top:5px solid #8da9b5}
.platinum{border-top:5px solid #66716e}
.destinations{background:#173b30;color:white}
.destinations .heading{color:#e4c88e}
.destination-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.destination{position:relative}
.destination img{width:100%;height:250px;object-fit:cover}
.destination h3{padding:15px 0;color:#e4c88e}
.destination p{line-height:1.6;color:#ddd}
.passport{background:#eee9dc;text-align:center}
.passport-box{max-width:750px;margin:auto;padding:35px;background:white;border:1px solid #d9c69b;line-height:2}
.experience{background:white}
.register{background:#173b30;color:white}
.register .heading{color:#e4c88e}
form{max-width:600px;margin:auto;display:grid;gap:15px}
input,select{padding:15px;border:1px solid #ddd;width:100%;font-size:15px}
form button{padding:16px;background:#d6b777;color:#173b30;border:0;font-weight:bold;cursor:pointer}
#result{margin-top:20px;text-align:center;color:#e4c88e}
footer{background:#10271f;color:#ccc;padding:30px;text-align:center;line-height:2}
@media(max-width:750px){
nav{flex-wrap:wrap;gap:15px}
nav a{margin:5px}
.hero h1{font-size:38px}
.cards,.destination-grid{grid-template-columns:1fr}
section{padding:50px 6%}
}
</style>
</head>
<body>

<nav>
<div class="logo">WOODBOURNE<br><small>PRIVILEGE CLUB</small></div>
<div>
<a href="#home">HOME</a>
<a href="#membership">MEMBERSHIP</a>
<a href="#destinations">DESTINATIONS</a>
<a href="#passport">PASSPORT</a>
<a href="#register">JOIN US</a>
</div>
</nav>

<header class="hero" id="home">
<div>
<h1>More Than a Stay. A Relationship That Welcomes You.</h1>
<p>Discover exclusive hospitality, personalised privileges and memorable experiences across Goa, Bengaluru and Kolkata.</p>
<a class="btn" href="#membership">EXPLORE MEMBERSHIP</a>
</div>
</header>

<section>
<h2 class="heading">Welcome to Privilege Club</h2>
<p class="sub">One membership. Three destinations. A world of memorable hospitality.</p>
<p style="text-align:center;max-width:800px;margin:auto;line-height:2;color:#666">
Woodbourne Privilege Club is designed to recognise our guests and make every visit special. Enjoy personalised recognition, exclusive culinary experiences and exceptional hospitality across our participating destinations.
</p>
</section>

<section id="membership">
<h2 class="heading">Membership Levels</h2>
<p class="sub">Discover a level of hospitality designed around you.</p>
<div class="cards">
<div class="card gold">
<h3>GOLD</h3>
<p>Entry Membership</p>
<ul>
<li>Welcome drink</li>
<li>Priority check-in</li>
<li>Birthday dessert</li>
<li>Reservation assistance</li>
<li>Selected event invitations</li>
</ul>
</div>
<div class="card diamond">
<h3>DIAMOND</h3>
<p>Premium Membership</p>
<ul>
<li>Special welcome amenity</li>
<li>Late checkout until 2 PM*</li>
<li>One-category room upgrade*</li>
<li>Birthday dessert and beverage</li>
<li>Priority reservations</li>
<li>Priority event invitations</li>
</ul>
</div>
<div class="card platinum">
<h3>PLATINUM</h3>
<p>Elite Membership</p>
<ul>
<li>Personalised welcome amenity</li>
<li>Late checkout until 4 PM*</li>
<li>One-category room upgrade*</li>
<li>Special birthday experience</li>
<li>Personalised assistance</li>
<li>Exclusive event invitations</li>
<li>Annual appreciation gift</li>
</ul>
</div>
</div>
<p class="sub" style="margin-top:25px">*Subject to availability and operational conditions. Membership qualification is based on completed room nights within 12 months.</p>
</section>

<section class="destinations" id="destinations">
<h2 class="heading">Three Destinations</h2>
<p class="sub" style="color:#ddd">Explore hospitality across three unique destinations.</p>
<div class="destination-grid">
<div class="destination">
<img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=700" alt="Goa beach">
<h3>GOA</h3>
<p>Woodbourne Indismart Resort. Experience tropical hospitality, Goan cuisine and memorable resort experiences.</p>
</div>
<div class="destination">
<img src="https://images.unsplash.com/photo-1511381939415-e44015466834?w=700" alt="Chocolate">
<h3>BENGALURU</h3>
<p>Chocolate House. Discover chocolate tasting, patisserie workshops and delightful culinary experiences.</p>
</div>
<div class="destination">
<img src="https://images.unsplash.com/photo-1558431382-27e303142255?w=700" alt="Kolkata">
<h3>KOLKATA</h3>
<p>Indismart Hotel. Explore Bengali culinary traditions, cultural dining and personalised hospitality.</p>
</div>
</div>
</section>

<section id="passport" class="passport">
<h2 class="heading">The Three-City Passport</h2>
<p class="sub">Three destinations. One unforgettable journey.</p>
<div class="passport-box">
<h2>YOUR HOSPITALITY JOURNEY</h2>
<p>GOA → BENGALURU → KOLKATA</p>
<hr>
<p>First completed stay – Welcome to the Club</p>
<p>Two different cities – Two-City Explorer</p>
<p>All three cities – Three-City Explorer</p>
<p>All three within 12 months – Special culinary experience invitation</p>
</div>
</section>

<section class="experience">
<h2 class="heading">The IIHM Experience</h2>
<p class="sub">Where hospitality meets culinary creativity.</p>
<div class="cards">
<div class="card">
<h3>Goan Culinary Experience</h3>
<p>Goan food tastings, seasonal menus and exclusive chef's table experiences.</p>
</div>
<div class="card">
<h3>The Chocolate Experience</h3>
<p>Chocolate tastings, pastry workshops, dessert demonstrations and patisserie experiences.</p>
</div>
<div class="card">
<h3>Bengal Culinary Experience</h3>
<p>Bengali food festivals, traditional menu tastings and seasonal culinary events.</p>
</div>
</div>
</section>

<section class="register" id="register">
<h2 class="heading">Join the Privilege Club</h2>
<p class="sub" style="color:#ddd">Begin your journey with Woodbourne.</p>
<form id="memberForm">
<input type="text" id="name" placeholder="Full Name" required>
<input type="tel" id="phone" placeholder="Mobile Number" required>
<input type="email" id="email" placeholder="Email Address" required>
<label>Birthday</label>
<input type="date" id="birthday" required>
<select id="city" required>
<option value="">Select City of Residence</option>
<option>Goa</option>
<option>Bengaluru</option>
<option>Kolkata</option>
<option>Other</option>
</select>
<label><input type="checkbox" required style="width:auto"> I accept the membership terms and conditions.</label>
<button type="submit">REGISTER NOW</button>
</form>
<div id="result"></div>
</section>

<footer>
<h3>WOODBOURNE PRIVILEGE CLUB</h3>
<p>More Than a Stay. A Relationship That Welcomes You.</p>
<p>Goa | Bengaluru | Kolkata</p>
<p>© 2026 Woodbourne Privilege Club. All Rights Reserved.</p>
</footer>

<script>
document.getElementById("memberForm").addEventListener("submit",function(e){
e.preventDefault();
const name=document.getElementById("name").value;
const id="WPC"+Math.floor(100000+Math.random()*900000);
document.getElementById("result").innerHTML=
"<h2>Welcome to the Club, "+name+"!</h2>"+
"<p>Your demonstration membership ID is:</p>"+
"<h2>"+id+"</h2>"+
"<p>Your registration has been recorded for this session.</p>";
});
</script>
</body>
</html>


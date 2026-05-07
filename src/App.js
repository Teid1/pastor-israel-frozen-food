/* Global styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Arial', sans-serif;
}

body {
  background-color: #f0f8ff;
  color: #333;
  overflow-x: hidden;
}

/* Header & Navigation Bar */
header {
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: 15px;
  z-index: 10;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

nav .logo img {
  max-width: 150px;
}

nav ul {
  list-style: none;
  display: flex;
}

nav ul li {
  margin-left: 20px;
}

nav ul li a {
  color: #fff;
  text-decoration: none;
  font-size: 1rem;
  font-weight: bold;
  transition: color 0.3s ease;
}

nav ul li a:hover {
  color: #ff6347;
}

/* Home Section */
.home-section {
  background: url('/images/fish.jpg') no-repeat center center/cover;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.hero-image h1 {
  font-size: 3rem;
  color: white;
}

.hero-image p {
  font-size: 1.5rem;
  color: white;
}

/* Product Gallery Section */
.products-section {
  padding: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.product-gallery {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.product-item {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(5px);
  padding: 20px;
  border-radius: 10px;
  width: 200px;
  text-align: center;
  transition: transform 0.3s ease;
}

.product-item:hover {
  transform: scale(1.05);
}

.product-item img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}

.product-item p {
  margin-top: 10px;
  font-weight: bold;
}

/* TikTok Embed Section */
.tiktok-section {
  padding: 50px;
  text-align: center;
}

.tiktok-widget {
  margin-top: 20px;
}

/* Contact Section */
.contact-section {
  padding: 50px;
  text-align: center;
}

.whatsapp-button {
  display: inline-block;
  background-color: #25D366;
  color: white;
  padding: 15px 25px;
  border-radius: 25px;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.whatsapp-button:hover {
  background-color: #128C7E;
}

/* Footer */
footer {
  background-color: #1e90ff;
  color: white;
  text-align: center;
  padding: 10px;
  position: fixed;
  width: 100%;
  bottom: 0;
}
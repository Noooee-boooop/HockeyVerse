* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #15141a;
  color: #eee8f2;
  font-family: Georgia, serif;
}

/* HEADER */

.hero {
  background: #292035;
  text-align: center;
  padding: 65px 20px;
  border-bottom: 1px solid #44364f;
}

.hero h1 {
  font-size: 3rem;
  margin: 0 0 12px;
}

.hero p {
  color: #c5b8ce;
  margin: 0;
}

/* MAIN */

main {
  max-width: 1250px;
  margin: auto;
  padding: 40px 25px;
}

main h2 {
  margin-bottom: 25px;
}

/* CHARACTER GALLERY */

.character-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* CHARACTER CARDS */

.character-card {
  display: block;
  background: #29232f;
  padding: 10px;
  border: 1px solid #494052;
  border-radius: 17px;
  overflow: hidden;
  text-decoration: none;
  transition: transform 0.25s ease,
              border-color 0.25s ease;
}

.character-card:hover {
  transform: translateY(-5px);
  border-color: #a98bc5;
}

/* IMAGE SPACE */

.character-image {
  width: 100%;
  aspect-ratio: 3 / 4;
  background: #44344f;
  border-radius: 11px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* FOOTER */

footer {
  text-align: center;
  padding: 35px;
  color: #89818e;
  font-size: 13px;
}

/* MOBILE */

@media (max-width: 650px) {

  .hero h1 {
    font-size: 2.3rem;
  }

  main {
    padding: 30px 16px;
  }

  .character-gallery {
    display: flex;
    overflow-x: auto;
    gap: 14px;
    padding-bottom: 15px;
    scroll-snap-type: x mandatory;
  }

  .character-card {
    flex: 0 0 78%;
    scroll-snap-align: center;
  }

}

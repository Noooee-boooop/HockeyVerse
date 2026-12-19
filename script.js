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

/* CATALOG */

main {
  width: 100%;
  max-width: 1250px;
  margin: 0 auto;
  padding: 40px 25px;
}

main h2 {
  margin: 0 0 25px;
}

/* GALLERY */

.character-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  width: 100%;
}

/* CARDS */

.character-card {
  display: block;
  width: 100%;
  min-width: 0;
  padding: 10px;
  background: #29232f;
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

/* IMAGE PLACEHOLDER */

.character-image {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  background-color: #44344f;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 11px;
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
    flex-direction: row;
    gap: 14px;
    overflow-x: auto;
    overflow-y: hidden;
    width: 100%;
    padding: 5px 2px 15px;
    scroll-snap-type: x mandatory;
  }

  .character-card {
    flex: 0 0 78%;
    width: 78%;
    min-width: 78%;
    scroll-snap-align: center;
  }

}

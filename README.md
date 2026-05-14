# Country Higher or Lower

Country Higher or Lower is a small browser game where you compare two countries and guess which one has the higher population.

You can play the GitHub Pages version here:

https://kamrul-sys.github.io/country-higher-lower/

You can also play it on my blog here:

https://kami-media.blogspot.com/p/country-higher-or-lower-game-play-free.html

I made this as a JavaScript web game and as another experiment with API-based data. The basic idea is simple: the game shows two countries, reveals one population number, and asks you to guess whether the other country has a higher or lower population.

The country data is based on the REST Countries API:

https://restcountries.com/

Instead of requesting the API during every round, the country data was fetched beforehand and converted into a local JSON file. This makes the game faster and more stable, especially compared to relying on live API calls during gameplay.

The flag images are loaded from FlagCDN:

https://flagcdn.com/

The game uses ISO 3166-1 alpha-2 country codes to match countries with their flag images.

I wrote more about this project here:

https://kami-media.blogspot.com/2026/04/i-built-country-higher-or-lower-game.html

More of my projects are collected here:

https://kami-media.blogspot.com/p/projects.html

## Disclaimer

This project was made for learning and experimentation. It demonstrates working with APIs, local JSON datasets, dynamic flag images, and simple browser-based game logic.

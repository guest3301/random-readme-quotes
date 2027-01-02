# Random quotes generator for your README files

A simple app in nodejs that generates a random quotes referenced in 'Getting Over It with Bennett Foddy' everyday or the specified duration. 

There already exists alternatives that generate random quotes daily for readme's, but I wanted to build my own from scratch for these specific kind of quotes. Without relying on LLMs to generate code.

I decided to write it in nodejs because I wanted to  brush up my JS skills.

[![Getting Over It](https://random-readme-quotes.onrender.com/api/display?color=48F73B&background=000000&height=200&width=700&duration=3600)](https://github.com/guest3301/random-readme-quotes)

_Updates every 1 hour._


# TODO

- Move to a dedicated server
- Deploy with Docker
- Implement caching with Redis
- Make 'duration=<value>' respect outside the GitHub's Camo caching, currently caching relies on Cache-Control Header sent by the server.


# Usage

The project is currently deployed to render.com (on Hobby plan)

```
https://random-readme-quotes.onrender.com/api/display?color=48F73B&background=000000&height=200&width=700&duration=15
```
parameters:
- color=`hex` (to specify the font color)
- background=`hex` (to specify the background color)
- height=`value`&width=`value` (specifies height and width of the image)
- duration=`seconds` (to specify for long the quote should stay, defaults to 1 day when unspecified. eg: 3600 = 1 hour, 86400 = 1 day)

To use in README.md files:
```
[![Getting Over It Quotes](https://random-readme-quotes.onrender.com/api/display?color=48F73B&background=000000&height=200&width=700&duration=3600)](https://example.com/)
```

> [!NOTE]  
> Since this project is deployed on render.com Hobby tier, you might need to separately access `random-readme-quotes.onrender.com` once
> to make sure the server is started, after that, you only need to do it once. Mostly, for the first time. Do the same if image fails to show up.
> Until I deploy it somewhere else:)



# Running the project locally.

### Prerequisites:

- nodejs (v22+)
- git & bash

Clone into the repo with:
```bash
git clone https://github.com/guest3301/random-readme-quotes.git && cd random-readme-quotes
```
Install npm packages with:
```bash
npm install express nodemon
```
Run with:
```bash
npm run start
# or
npm start
```

The project will be available at https://localhost:3000 after a successful start.

--- 

When editing the code and want to make sure the app is reloaded automatically, run with:

```bash
npm run dev
```

# Contributions

Feel free to fork the project and contribute any features/changes by opening a pull request.

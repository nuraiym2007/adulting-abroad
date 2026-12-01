ADULTING ABROAD - WEB Development Project

1.

Neptun Code: QBOSZN  
Name: Nuraiym Janbolat

2.

My website is an informative and interactive website designed for international students who are about to start their independent lives here in Hungary. The website provides practical information about the essentials they need to know so that it can help them adapt to the new environment faster.

3.

GET - Local JSON file: data/tips.json (It contains survival tips for international students living here. Each object contains four properties: id, title, category and description.)

Data is mapped to the website's topic as follows:

id - unique identifier of each tip  
title - headings of the tips  
category - topic of the tip, such as household-related, food-related, etc.  
description - advice for newcomers

Data is loaded using fetch(), await and async, and it is displayed on the Survival Guide page.

POST - API endpoint: https://jsonplaceholder.typicode.com/posts

The API is used to submit new survival tips through the form. Submitted information includes the visitor's name, email, selected category (which they want to give advice on), survival tip, website rating and permission to share the tip.

JSONPlaceholder simulates a successful submission and returns a response containing an ID, but the submitted data is not stored permanently.

4.

js/guide.js - Responsible for the interactive functionality of my Survival Guide page (submitting, clicking, searching for information, etc.)

- Loads survival tips from the local JSON file using fetch(), await and async.
- Creates and displays survival tip articles using DOM manipulation.
- Searches tips.
- Filters tips according to the selected category.
- Sorts the titles of the tips alphabetically.
- Resets the filters.
- Handles user interactions through event listeners.
- Collects form input and sends it to JSONPlaceholder using a POST request.
- Shows loading, success and error messages.
- Resets the form after successful submission.

5.

Tool: ChatGPT  
Period of use: November 17–30, 2026

1. Planning and topic selection

I asked for suggestions, example structures and features suitable for our assignment.

I chose Adulting Abroad as my topic and adapted the suggested content and structure to focus more on new students coming to Hungary.

2. HTML and CSS

I asked for explanations of each HTML element and CSS property and learned everything all over again.

I selected my colour palette and adjusted font sizes, spacing, page layouts and content. I got example website HTML and CSS code, and I went through it to gain a full understanding. Then I started writing my own code, adapting, simplifying and removing unnecessary properties.

I reviewed the code, compared techniques with the course materials and checked the appearance of the website in the browser.

3. JavaScript and JSON

I asked for explanations, practice exercises and code examples related to the things we learned.

After understanding everything, I adapted the suggested examples to my own website, wrote the code independently and corrected mistakes with AI assistance.

I used the browser console and tested data loading, searching, filtering, sorting, resetting and form submission.

4. Debugging and code improvement

I asked AI to identify my errors and incorrect syntax, and then I improved and simplified my code further.

I corrected variable names, colour assignments and function implementations based on the explanations.

I ran the updated code and checked whether the relevant functionality worked correctly.

5. Information and ideas

AI made my ideas sound more formal and improved my writing. It gave me ideas for survival tips, how to write my descriptions and how to put my explanations in a more formal way.

ChatGPT also taught me about object-fit: cover, which crops images to fit their containers without stretching or distorting them, so I used it for the images on my daily-life.html page.

6.

Course materials - https://webdev.matyusweb.hu/en/

Used as the main learning resource for HTML, CSS, responsive design, JavaScript, DOM manipulation, JSON, GET and POST requests.

ChatGPT - OpenAI

Used for project planning, code examples, explanations, debugging, content development and design improvements. Further details are provided above in Sections 4 and 5.

JSONPlaceholder  
https://jsonplaceholder.typicode.com/

Used as a testing API for submitting survival tips through a POST request.

Google Fonts – Lora  
https://fonts.google.com/specimen/Lora

Used for the website's font.

Information sources I used for my website:

National Health Insurance Fund (NEAK)  
https://neak.gov.hu/

Healthcare and TAJ card information.

National Tax and Customs Administration (NAV)  
https://nav.gov.hu/

Tax card and employment-related information.

Corvinus University of Budapest  
https://www.uni-corvinus.hu/

University administration, student services and library information.

National Directorate-General for Aliens Policing  
https://oif.gov.hu/

Residence permit information.

Budapest Transport Centre (BKK)  
https://bkk.hu/en/

Public transportation, tickets and travel passes.

MÁV Group  
https://www.mavcsoport.hu/

Train and intercity transportation information.

Google Maps  
https://maps.google.com/

Location links for cafés, libraries, entertainment venues, sports facilities, restaurants and tourist destinations.

DAILY LIFE AND TOURISM RESOURCES

We Love Budapest  
https://welovebudapest.com/en/

Metropolitan Ervin Szabó Library  
https://fszek.hu/en/

Akvárium Klub  
https://en.akvariumklub.hu/

Instant-Fogas  
https://instant-fogas.com/

A38 Ship  
https://www.a38.hu/en/

Corvinus Sport Center  
https://corvinussportcenter.hu/en/

Liget Budapest  
https://ligetbudapest.hu/en/

Visit Hungary  
https://visithungary.com/

Visit Miskolc  
https://www.visitmiskolc.hu/en/

Taste Hungary  
https://tastehungary.com/

Images are from Pinterest.
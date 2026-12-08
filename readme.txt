Names: Thinh Nguyen

Emails: thinhtn3@uci.edu

Project Basics
What framework(s) did you use?
Ionic 9 with Angular 22
Capacitor Preferences plugin

How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
Prerequisites:
- Node.js
- Ionic CLI: npm install -g @ionic/cli
In root, run:
  npm install
  ionic serve
Then open http://localhost:8100
Note: An internet connection is needed for the Anteater API and Google Font

How long, in hours, did it take you to complete this assignment?
11-12 hours

What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
- Anteater API: https://anteaterapi.com/v2/rest
- Ionic docs: https://ionicframework.com/docs
- Ionic Alert: https://ionicframework.com/docs/api/alert
- Ionic Toast: https://ionicframework.com/docs/api/toast
- Capacitor Preferences: https://capacitorjs.com/docs/apis/preferences
- Ionic Tabs: https://ionicframework.com/docs/api/tabs

What classmates or other individuals did you consult as part of this assignment? What did you discuss?
None

Requirements
Overall
How many assignment points do you believe you completed (replace the *'s with your numbers)?
11/10

1/1 Styling
1/1 Re-used Component
1/1 Multiple pages
2/2 Interactivity
3/3 Advanced feature
2/2 Use of design/ accessibility principle (1 base + 1 bonus)
1/2 Overall compelling submission (1 base + 1 bonus)

Part 1: Styling
In a couple of sentences, describe what styling you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
Blue (#0064a4) and gold (#f1c400) color scheme (represent UCI colors) set in src/theme/variables.scss
Font is Nunito
Another CSS property is rounded corners for cards and header banners

Part 2: Basic features
In a couple of sentences each, describe your app's ...

re-usable components:
Course cards that shows a course's title, number and units, and expands to show the description and prerequisites. 
All cards has one button, set by the page. It is used on Search to save and My Plan tab to remove.

pages.
Search: pick a department with an optional course number and list matching courses
My Plan: lists saved courses with the total units. 
A tab bar switches between them Search and My Plan

interactive feature(s).
Search courses allows for card expansion
Saving a course with toast confirmation
Removing a course with an alert to confirm 
The total units update as the plan changes

Part 3: Advanced feature
What advanced feature did your app implement? In about a paragraph, describe the feature, making sure to justify how it meaningfully impacts the user experience.
1. App fetches from Anteater API and uses current course data with descriptions and prerequisites
2. Courses are saved via Capacitor Preferences, ensuring courses are persistent after reloads
3. If API fails, a clear error message is warns the user

Part 4: Design & accessibility
In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both WHY that principle mattered to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
Students often either plan courses on their phones or laptops, the list of courses has to be compatible with both sizes but also compatible with an onscreen keyboard as well
Responsive: on a phone (480px wide or less) the search form is stacked as column. At 768px and wider the form is one row. 
Accessibility: the long list must be usable with a keyboard or screen reader. Each card header is reachable with Tab and opens with Enter, has an aria-label and aria-expanded. The Remove button is red and asks for confirmation to prevent accidental deletes.

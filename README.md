# Deep Thought Storyboard Assignment

Here is how I approached the execution of the assignment :

## Task 1: Webpage Creation

The goal was to build the HTML and CSS for the storyboard feature, making sure it matches the Figma design in both collapsed and expanded states.

### Execution steps

1.  HTML Structure
    *   I started by setting up a semantic HTML5 structure.
    *   Then used specific tags like header, main, and aside to clearly separate the navigation, content, and sidebars.
    *   After that I created a main wrapper class called app-container to handle the positioning of the fixed sidebars.

2.  CSS Styling
    *   For the layout, I used CSS Grid on the asset cards. This allows them to automatically wrap to the next line based on the screen width.
    *   I implemented specific classes for the journey board states (collapsed and expanded).
    *   Then added a transition property to the width so the sidebar animates smoothly when opened or closed.
    *   To get the styling exactly right, I used the Inspect Element tool in the browser. This helped me grab the exact hex codes for the blue and gray themes and measure the precise padding for the buttons.
    *   I matched the icons by looking for standard FontAwesome equivalents that matched the design.

## Task 2: Dynamic Functionality

The goal here was to take the static HTML and make it dynamic by rendering the content using JavaScript.

### Execution steps

    *   I created a script file and declared a local variable named projectData.
    *   Then structured this variable to mimic a real JSON response from a server, containing the project title and the list of assets.
    *   Next I wrote a function called createAssetCard to generate the HTML for each card.
    *   Instead of writing HTML for every single card, I used a loop to go through the data array.
    *   The code checks the type of each asset (like video or input) and generates the correct HTML tags automatically.
    *   I also populated the list items in the Journey Board dynamically based on the task titles in the data.
    *   Then I added a click event listener to the arrow button on the sidebar to toggle the collapsed class.
    *   I also added logic to the asset descriptions so they expand and collapse when you click on the header.

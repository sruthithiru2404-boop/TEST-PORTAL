/* ===== questions.js ===== */
// QUESTION BANK. Each row: [question, CORRECT answer, wrong 1, wrong 2, wrong 3]
// The correct answer is always written first; the portal shuffles the options automatically.
const QUIZ = {
  html: {
    name: 'HTML',
    desc: 'Structure and content of web pages',
    color: '#ff9966',
    color2: '#ff5e62',
    ink: '#ffffff',
    tag: 'HTML',
    q: [
      ["Which tag is used to create an ordered list?", "<ol>", "<ul>", "<li>", "<list>"],
      [
        'What does HTML stand for?',
        'Hyper Text Markup Language',
        'High Text Machine Language',
        'Hyper Transfer Markup Language',
        'Home Tool Markup Language',
      ],
      ['Which tag is used to create a hyperlink in HTML?', '<a>', '<link>', '<href>', '<url>'],
      ['Which attribute specifies the destination of a hyperlink?', 'href', 'src', 'alt', 'target'],
      ['Which tag is used to create a line break?', '<br>', '<lb>', '<break>', '<newline>'],
      ['Which tag defines the title of a web page?', '<title>', '<heading>', '<head>', '<name>'],
      ['HTML documents are saved with which extension?', '.html', '.css', '.js', '.py'],
      ['HTML tags are enclosed within which symbols?', '< >', '( )', '[ ]', '{ }'],
      ['Which tag is used to create a horizontal line?', '<hr>', '<line>', '<horizontal>', '<hl>'],
      ['HTML is mainly a __ language.', 'Markup', 'Programming', 'Database', 'Query'],
      [
        'Which attribute opens a link in a new tab?',
        'target="_blank"',
        'new="tab"',
        'open="new"',
        'tab="new"',
      ],
      ['Which attribute specifies the image location?', 'src', 'href', 'path', 'location'],
      ['Which tag defines a list item?', '<li>', '<item>', '<list>', '<i>'],
      ['Which tag defines the description of a term?', '<dd>', '<dt>', '<desc>', '<definition>'],
      [
        'Which HTML element is used to create a clickable email link?',
        '<a href="mailto:...">',
        '<email>',
        '<mail>',
        '<send>',
      ],
      [
        'An absolute URL contains:',
        'Complete web address',
        'Only a file name',
        'Only a folder name',
        'Only an extension',
      ],
      [
        'Which tag can be used to display an image as a link?',
        '<img> inside <a>',
        '<link> inside <image>',
        '<picture> inside <link>',
        '<url> inside <img>',
      ],
      [
        'A relative URL refers to:',
        'A path relative to the current document',
        'A complete external web address',
        'An email address',
        'An IP address only',
      ],
      ['Which tag defines a table data cell?', '<td>', '<data>', '<cell>', '<tc>'],
      ['Which tag gives a title to a table?', '<caption>', '<title>', '<tabletitle>', '<heading>'],
      ['Which attribute is related to spanning rows?', 'rowspan', 'colspan', 'cellspan', 'span'],
      [
        'Which input type is used for a password?',
        'type="password"',
        'type="pass"',
        'type="secure"',
        'type="hidden-password"',
      ],
      ['Which HTML tag is used to embed audio?', '<audio>', '<sound>', '<music>', '<mp3>'],
      [
        'Which HTML5 element is used for navigation links?',
        '<nav>',
        '<navigate>',
        '<navigation>',
        '<links>',
      ],
      [
        'Which HTML element is used to define a contact address?',
        '<address>',
        '<contact>',
        '<location>',
        '<info>',
      ],
      [
        'Which tag is used to define an abbreviation?',
        '<abbr>',
        '<short>',
        '<abbre>',
        '<shortform>',
      ],
      ['Which type of list uses numbers by default?', '<ol>', '<ul>', '<dl>', '<list>'],
      [
        'Which input type is used for URLs?',
        'type="url"',
        'type="link"',
        'type="website"',
        'type="web"',
      ],
      [
        'Which element is used to define a media resource?',
        '<source>',
        '<media>',
        '<resource>',
        '<file>',
      ],
      [
        'Which HTML element can be used to embed an external webpage?',
        '<iframe>',
        '<external>',
        '<web>',
        '<page>',
      ],
      [
        'Which technology is commonly used with HTML to add presentation and styling?',
        'CSS',
        'SQL',
        'PHP',
        'Python',
      ],
      [
        'What is the purpose of the <!DOCTYPE html> declaration?',
        'To tell the browser the HTML version',
        'To create a heading',
        'To add CSS',
        'To create a paragraph',
      ],
      [
        'Which tag is used to define metadata about an HTML document?',
        '<meta>',
        '<data>',
        '<info>',
        '<details>',
      ],
      [
        'Which tag is used to define a comment in HTML?',
        '<!-- comment -->',
        '// comment',
        '/* comment */',
        '## comment',
      ],
      ['Which tag is used to highlight text?', '<mark>', '<highlight>', '<h>', '<important>'],
      ['Which tag is used for a long quotation?', '<blockquote>', '<longquote>', '<quote>', '<bq>'],
      ['Which symbol is used to assign a value to an attribute?', '=', ':', '-', '#'],
      [
        'Which attribute is commonly used to uniquely identify an element?',
        'id',
        'unique',
        'identify',
        'key',
      ],
      [
        'Which tag is commonly used as a generic block container?',
        '<div>',
        '<span>',
        '<container>',
        '<box>',
      ],
      [
        'What does semantic HTML mean?',
        'HTML elements that describe their meaning',
        'HTML with only CSS',
        'HTML without tags',
        'HTML used only for images',
      ],
      ['Which input type hides entered characters?', 'password', 'text', 'hidden', 'secure'],
      [
        'What is the default alignment of text in most HTML elements?',
        'Left',
        'Center',
        'Right',
        'Justify',
      ],
      [
        'Which tag is used to create a clickable button?',
        '<button>',
        '<click>',
        '<btn>',
        '<clickbutton>',
      ],
      [
        'Which tag is used to mark text that has been quoted from another source?',
        '<q>',
        '<quote>',
        '<quotation>',
        '<textquote>',
      ],
      [
        'Which element is normally used for grouping block-level content?',
        '<div>',
        '<span>',
        '<group>',
        '<block>',
      ],
      [
        'Which element is suitable for showing a disk usage value?',
        '<meter>',
        '<progress>',
        '<usage>',
        '<storage>',
      ],
      [
        'Which tag contains the annotation text inside ruby markup?',
        '<rt>',
        '<rubytext>',
        '<annotation>',
        '<note>',
      ],
      [
        'Which element is used to override the current text direction?',
        '<bdo>',
        '<bdi>',
        '<direction>',
        '<dir>',
      ],
      ['Can a table contain more than one <tbody>?', 'Yes', 'No', 'Only one', 'Only two'],
      [
        'Which input type is used for selecting a time?',
        'type="time"',
        'type="clock"',
        'type="hour"',
        'type="timeselect"',
      ],
    ],
  },
  css: {
    name: 'CSS',
    desc: 'Styling, layout and responsive design',
    color: '#36d1dc',
    color2: '#5b86e5',
    ink: '#ffffff',
    tag: 'CSS',
    q: [
      [
        'What does CSS stand for?',
        'Cascading Style Sheets',
        'Computer Style Sheets',
        'Creative Style Sheets',
        'Colorful Style Sheets',
      ],
      [
        'Which HTML tag is used to link an external CSS file?',
        '<link>',
        '<css>',
        '<style>',
        '<script>',
      ],
      [
        'Which attribute is used in the <link> tag to specify the CSS file?',
        'href',
        'src',
        'rel',
        'type',
      ],
      [
        'Which property is used to change the font size?',
        'font-size',
        'text-size',
        'size',
        'font-style',
      ],
      ['Which symbol is used for an ID selector?', '#', '.', '*', '@'],
      [
        'Which CSS method is written inside the HTML element?',
        'Inline CSS',
        'Internal CSS',
        'External CSS',
        'Embedded CSS',
      ],
      ['Which HTML tag is used for internal CSS?', '<style>', '<css>', '<script>', '<link>'],
      ['Which symbol is used for a class selector?', '.', '#', '@', '*'],
      ['Where is internal CSS usually placed?', '<head>', '<body>', '<footer>', '<html>'],
      [
        'What is the correct CSS syntax?',
        'p { color: red; }',
        'p = color:red;',
        'p: color = red;',
        'p(color:red)',
      ],
      [
        'Which property controls the size of a background image?',
        'background-size',
        'image-size',
        'bg-size',
        'background-scale',
      ],
      [
        'Which property controls background repetition?',
        'background-repeat',
        'repeat-background',
        'bg-repeat',
        'image-repeat',
      ],
      ['What is the range of opacity values?', '0 to 1', '0 to 10', '0 to 100', '1 to 100'],
      [
        'Which property controls the spacing between letters?',
        'letter-spacing',
        'word-spacing',
        'character-spacing',
        'text-spacing',
      ],
      [
        'Which property converts text to uppercase/lowercase?',
        'text-transform',
        'text-case',
        'font-transform',
        'case-transform',
      ],
      [
        'Which property creates a shadow around a box?',
        'box-shadow',
        'shadow',
        'element-shadow',
        'border-shadow',
      ],
      [
        'Which display value makes an element behave like a block?',
        'block',
        'inline',
        'flex',
        'block-element',
      ],
      ['Which position value is the default?', 'static', 'absolute', 'fixed', 'relative'],
      [
        'Which pseudo-class is used when the mouse pointer is over an element?',
        ':hover',
        ':mouse',
        ':over',
        ':pointer',
      ],
      [
        'Which pseudo-class selects the first child?',
        ':first-child',
        ':first',
        ':child-first',
        ':first-element',
      ],
      [
        'Which property controls the space between table cells?',
        'border-spacing',
        'cell-spacing',
        'table-spacing',
        'spacing-border',
      ],
      [
        'Which property is used to make an image responsive?',
        'width: 100%',
        'image: responsive',
        'responsive: true',
        'img-width: auto',
      ],
      [
        'Which CSS property can rotate an element?',
        'transform',
        'rotate-element',
        'rotation',
        'element-rotate',
      ],
      ['Which transform function scales an element?', 'scale()', 'resize()', 'zoom()', 'size()'],
      [
        'Which property is used to create animations?',
        'animation',
        'animate',
        'css-animation',
        'motion',
      ],
      [
        'Which rule defines animation keyframes?',
        '@keyframes',
        '@animation',
        '@frames',
        '@animate',
      ],
      [
        'Which property specifies animation duration?',
        'animation-duration',
        'animation-time',
        'duration-animation',
        'animate-duration',
      ],
      [
        'Which value makes an animation run forever?',
        'infinite',
        'forever',
        'unlimited',
        'repeat-all',
      ],
      [
        'Which property controls the transparency of a color using RGBA?',
        'alpha',
        'opacity',
        'rgba-alpha',
        'transparency',
      ],
      [
        'Which CSS notation represents a hexadecimal color?',
        '#FF0000',
        '@FF0000',
        '$FF0000',
        'FF#0000',
      ],
      [
        'Which property sets the font shorthand?',
        'font',
        'font-all',
        'font-style-all',
        'text-font',
      ],
      [
        'Which property controls the thickness of a border?',
        'border-width',
        'border-thickness',
        'border-size',
        'line-width',
      ],
      [
        'In margin: 10px 20px, what does 10px represent?',
        'Top and bottom',
        'Left and right',
        'Only top',
        'Only bottom',
      ],
      [
        'Which selector selects all <div> elements inside <p> elements?',
        'p div',
        'p > div',
        'p + div',
        'p.div',
      ],
      ['Which selector selects direct children?', '>', '+', '~', '*'],
      ['Which property makes text italic?', 'font-style', 'text-italic', 'italic', 'font-type'],
      [
        'Which property adds space outside an element?',
        'margin',
        'padding',
        'border',
        'outside-space',
      ],
      ['Which value makes an element completely transparent?', '0', '1', '10', '100'],
      ['Which symbol selects all elements?', '*', '#', '.', '&'],
      [
        'Which value moves an element to the left?',
        'float: left',
        'left',
        'float-left',
        'move-left',
      ],
      [
        'Which display value makes an element take the full available width?',
        'block',
        'inline',
        'small',
        'flex',
      ],
      [
        'Which property controls the color of a border?',
        'border-color',
        'border-paint',
        'color-border',
        'line-color',
      ],
      ['What is the minimum value of opacity?', '0', '1', '-1', '10'],
      [
        'Which property changes text to uppercase or lowercase?',
        'text-transform',
        'text-case',
        'text-change',
        'font-transform',
      ],
      [
        'Which CSS property is used to set the text decoration?',
        'text-decoration',
        'text-style',
        'decoration-text',
        'font-decoration',
      ],
      ['Which tag is used to add a horizontal line?', '<hr>', '<line>', '<horizontal>', '<br>'],
      [
        'Which tag is used to highlight important text?',
        '<strong>',
        '<important>',
        '<bold>',
        '<marking>',
      ],
      [
        'Which tag is used to add a comment in HTML?',
        '<!-- comment -->',
        '// comment',
        '/* comment */',
        '# comment',
      ],
      ['Which tag is used for an inline container?', '<span>', '<div>', '<inline>', '<container>'],
      ['Which tag is used to embed audio?', '<audio>', '<sound>', '<music>', '<mp3>'],
    ],
  },
};

/* ===== questions_js_topics.js ===== */
// JAVASCRIPT TOPIC-WISE SUBJECTS. Same format: [question, CORRECT answer, wrong 1, wrong 2, wrong 3]
Object.assign(QUIZ, {
  js_basic: {
    name: 'JavaScript: Basic Concepts',
    desc: 'Intro, history, syntax, variables, let and const',
    color: '#7c3aed',
    color2: '#a78bfa',
    ink: '#ffffff',
    tag: 'JS',
    q: [
      ['What is JavaScript?', 'Programming Language', 'Operating System', 'Database', 'Hardware'],
      [
        'JavaScript is mainly used to make web pages ______.',
        'Interactive and Dynamic',
        'Slow',
        'Static',
        'Simple',
      ],
      ['Which language adds behaviour to a web page?', 'JavaScript', 'HTML', 'CSS', 'SQL'],
      [
        'JavaScript works together with which languages to build web pages?',
        'HTML and CSS',
        'C and C++',
        'Python and Java',
        'PHP and SQL',
      ],
      [
        'Which of the following is an example of JavaScript usage?',
        'All of the above',
        'Button Click',
        'Form Validation',
        'Changing Page Content',
      ],
      ['Who created JavaScript?', 'Brendan Eich', 'James Gosling', 'Dennis Ritchie', 'Bill Gates'],
      ['In which year was JavaScript created?', '1995', '1990', '2000', '2015'],
      ['JavaScript was created at which company?', 'Netscape', 'Microsoft', 'Google', 'Apple'],
      ['What was the initial name of JavaScript?', 'Mocha', 'Python', 'JScript', 'ECMAScript'],
      ['What is the name of the JavaScript standard?', 'ECMAScript', 'HTML', 'CSS', 'XML'],
      ['In which year was ES6 introduced?', '2015', '1995', '1997', '2009'],
      [
        'Which technology allows JavaScript to run on the server side?',
        'Node.js',
        'HTML',
        'CSS',
        'Bootstrap',
      ],
      [
        'Which HTML tag is used to write JavaScript code?',
        '<script>',
        '<html>',
        '<style>',
        '<body>',
      ],
      [
        'Which function is used to display text in the browser console?',
        'console.log()',
        'document.write()',
        'alert()',
        'print()',
      ],
      [
        'Which method displays text directly on a web page?',
        'document.write()',
        'console.log()',
        'prompt()',
        'input()',
      ],
      [
        'What is the output of the following code?\ndocument.write("Hello World!");',
        'Hello World!',
        'Hello',
        'World',
        'Error',
      ],
      [
        'What is JavaScript syntax?',
        'Rules for writing JavaScript code',
        'A computer',
        'A web browser',
        'An operating system',
      ],
      ['JavaScript is ______ sensitive.', 'Case', 'Number', 'Space', 'Symbol'],
      [
        'Which of the following is a valid JavaScript statement?',
        'let age = 20;',
        'let = age 20',
        'age let 20',
        '20 = age let',
      ],
      ['A JavaScript statement is an ______.', 'Instruction', 'Image', 'File', 'Folder'],
      ['Which symbol is used for a single-line comment?', '//', '/*', '#', '<!--'],
      ['Which symbols are used for a multi-line comment?', '/* */', '// //', '<!-- -->', '##'],
      [
        'What is the purpose of comments in JavaScript?',
        'To add notes in the code',
        'To execute code',
        'To display images',
        'To create variables',
      ],
      [
        'What is a variable?',
        'A place to store data',
        'A web browser',
        'A programming language',
        'An HTML tag',
      ],
      ['Which keyword is used to declare a variable?', 'let', 'print', 'display', 'write'],
      [
        'Which of the following is a valid variable name?',
        'studentName',
        '25age',
        'student name',
        'let',
      ],
      ['Which symbol is allowed in a JavaScript variable name?', '$', '@', '#', '%'],
      [
        'Can a JavaScript variable name start with a number?',
        'No',
        'Yes',
        'Sometimes',
        'All of the above',
      ],
      [
        'Which of the following is a valid variable declaration?',
        'let age = 20;',
        'let 20age = 20;',
        'let student name = "Ram";',
        'let = 20 age;',
      ],
      ['Are JavaScript variable names case-sensitive?', 'Yes', 'No', 'Sometimes', 'None'],
      [
        'Which of the following is NOT allowed in a variable name?',
        'Spaces',
        'Letters',
        'Numbers',
        'Underscore',
      ],
      [
        'Which keyword is used when a variable value can be changed?',
        'let',
        'const',
        'fixed',
        'static',
      ],
      [
        'Which keyword is used when a variable cannot be reassigned?',
        'const',
        'let',
        'var',
        'change',
      ],
      [
        'What is the output of this program?\nlet age = 20;\nage = 21;\nconsole.log(age);',
        '21',
        '20',
        'age',
        'Error',
      ],
      [
        'What is the output of this program?\nconst pi = 3.14;\nconsole.log(pi);',
        '3.14',
        'pi',
        '0',
        'Error',
      ],
      ['Can we reassign a value to a const variable?', 'No', 'Yes', 'Sometimes', 'Always'],
      [
        'What is the output?\nlet name = "Ram";\nconsole.log(name);',
        'Ram',
        'name',
        'Error',
        'undefined',
      ],
      [
        'What is the output?\nlet a = 10;\nlet b = 20;\nconsole.log(a + b);',
        '30',
        '10',
        '20',
        '1020',
      ],
      ['What is the output?\nlet x = 5;\nx = 10;\nconsole.log(x);', '10', '5', '15', 'Error'],
      [
        'What happens when we try to reassign a const variable?\nconst age = 20;\nage = 25;',
        'Error occurs',
        'Output is 20',
        'Output is 25',
        'Output is 45',
      ],
    ],
  },
  js_datatype: {
    name: 'JavaScript: Data Types',
    desc: 'Primitive and non-primitive data types',
    color: '#7e22ce',
    color2: '#c084fc',
    ink: '#ffffff',
    tag: 'TYPE',
    q: [
      [
        'What do data types specify in JavaScript?',
        'The type of data that can be stored in a variable',
        'The speed of a program',
        'The colour of the text',
        'The name of a variable',
      ],
      ['In let age = 25; what is the data type of 25?', 'Number', 'String', 'Boolean', 'Object'],
      [
        'In let name = "John"; what is the data type of "John"?',
        'String',
        'Number',
        'Boolean',
        'Undefined',
      ],
      [
        'In let isStudent = true; what is the data type of true?',
        'Boolean',
        'String',
        'Number',
        'Null',
      ],
      ['Into how many main categories are JavaScript data types divided?', '2', '3', '4', '5'],
      [
        'Which are the two categories of JavaScript data types?',
        'Primitive and Non-primitive',
        'Static and Dynamic',
        'Local and Global',
        'Internal and External',
      ],
      ['How many primitive data types are listed in this lesson?', '7', '5', '6', '3'],
      ['How many non-primitive data types are listed in this lesson?', '3', '2', '4', '7'],
      ['Which of these is a primitive data type?', 'Number', 'Object', 'Array', 'Function'],
      ['Which of these is a non-primitive data type?', 'Object', 'String', 'Boolean', 'Null'],
      ['Which of these is NOT a primitive data type?', 'Array', 'Symbol', 'Null', 'Undefined'],
      [
        'Which of these is NOT a non-primitive data type?',
        'Boolean',
        'Object',
        'Array',
        'Function',
      ],
      [
        'What kind of values do primitive data types store?',
        'Single values',
        'Collections of values',
        'Only functions',
        'Only objects',
      ],
      [
        'What are non-primitive data types used to store?',
        'Collections of values or more complex data',
        'Only a single number',
        'Only true or false',
        'Only empty values',
      ],
      [
        'Which data type stores integers and decimal numbers?',
        'Number',
        'String',
        'Boolean',
        'Symbol',
      ],
      ['What is the data type of 99.50?', 'Number', 'String', 'BigInt', 'Boolean'],
      [
        'What is the output?\nlet price = 99.50;\ndocument.write(price);',
        '99.5',
        '99.50',
        '9950',
        'price',
      ],
      [
        'What is the output?\nlet age = 25;\nlet price = 99.50;\ndocument.write(age + "<br>");\ndocument.write(price);',
        '25 and 99.5 on separate lines',
        '25 and 99.50 on separate lines',
        '2599.5 on one line',
        'Error',
      ],
      ['Which data type stores a sequence of characters?', 'String', 'Number', 'Boolean', 'BigInt'],
      [
        'A string can be enclosed within ______.',
        'single quotes, double quotes or backticks',
        'only double quotes',
        'only square brackets',
        'only curly braces',
      ],
      [
        'Which is a valid string declaration?',
        "let city = 'Chennai';",
        'let city = Chennai;',
        'let city = (Chennai);',
        'let city = <Chennai>;',
      ],
      [
        "What is the data type of 'Chennai' written in single quotes?",
        'String',
        'Number',
        'Symbol',
        'Undefined',
      ],
      [
        'What is the output?\nlet name = "John";\nlet city = \'Chennai\';\ndocument.write(name + "<br>");\ndocument.write(city);',
        'John and Chennai on separate lines',
        'name and city on separate lines',
        'JohnChennai on one line',
        'Error',
      ],
      ['Which data type can store only two values?', 'Boolean', 'Number', 'String', 'Null'],
      [
        'Which are the two values of the Boolean data type?',
        'true and false',
        '0 and 1 only',
        'yes and no',
        'on and off',
      ],
      [
        'What is the output?\nlet isStudent = true;\ndocument.write(isStudent);',
        'true',
        'isStudent',
        '1',
        'Error',
      ],
      [
        'Which data type represents a variable that is declared but has not been assigned a value?',
        'Undefined',
        'Null',
        'Boolean',
        'BigInt',
      ],
      ['What is the output?\nlet age;\ndocument.write(age);', 'undefined', 'null', '0', 'Error'],
      [
        'What does null represent?',
        'The intentional absence of a value',
        'A variable that is declared but not assigned',
        'The number zero',
        'A string with a space',
      ],
      [
        'What is the output?\nlet result = null;\ndocument.write(result);',
        'null',
        'undefined',
        '0',
        'Error',
      ],
      [
        'Which data type stores very large integer values that Number cannot safely represent?',
        'BigInt',
        'Number',
        'String',
        'Symbol',
      ],
      ['A BigInt value is written with which letter at the end?', 'n', 'b', 'L', 'i'],
      [
        'What is the output?\nlet number = 12345678901234567890n;\ndocument.write(number);',
        '12345678901234567890',
        '1.2345678901234567e+19',
        '12345678901234567890n',
        'Error',
      ],
      [
        'Which data type is used to create unique identifiers?',
        'Symbol',
        'String',
        'BigInt',
        'Boolean',
      ],
      [
        'What is the output?\nlet id1 = Symbol("id");\nlet id2 = Symbol("id");\ndocument.write(id1 === id2);',
        'false',
        'true',
        'id',
        'Error',
      ],
      [
        'Why is the result false when two Symbol("id") values are compared?',
        'Every Symbol is unique',
        'Symbols cannot hold text',
        '=== always returns false',
        'Both values are null',
      ],
      ['Which data type stores data in key-value pairs?', 'Object', 'Array', 'Boolean', 'Number'],
      [
        'What is the output?\nlet student = {\n  name: "Arun",\n  age: 20,\n  course: "JavaScript"\n};\ndocument.write(student.name);',
        'Arun',
        '20',
        'JavaScript',
        'name',
      ],
      [
        'How do you access the age property of an object named student?',
        'student.age',
        'student(age)',
        'student->age',
        'student::age',
      ],
      [
        'Which data type stores a list of values, such as fruit names, in a single variable?',
        'Array',
        'Boolean',
        'Symbol',
        'Undefined',
      ],
      [
        'What is the output?\nlet fruits = ["Apple", "Mango", "Orange"];\ndocument.write(fruits[0]);',
        'Apple',
        'Mango',
        'Orange',
        '0',
      ],
      [
        'What is the output?\nlet fruits = ["Apple", "Mango", "Orange"];\ndocument.write(fruits[2]);',
        'Orange',
        'Mango',
        'Apple',
        'Error',
      ],
      ['What is the index of the first item in a JavaScript array?', '0', '1', '-1', '2'],
      [
        'What is a Function in JavaScript?',
        'A block of reusable code that performs a specific task',
        'A variable that stores text',
        'A symbol used to compare values',
        'A type of comment',
      ],
      [
        'What is the output?\nfunction greet() {\n  document.write("Welcome");\n}\ngreet();',
        'Welcome',
        'greet',
        'Nothing is displayed',
        'Error',
      ],
      [
        'What is the output?\nfunction greet() {\n  document.write("Welcome");\n}',
        'Nothing is displayed',
        'Welcome',
        'greet',
        'Error',
      ],
      ['Which keyword is used to create a function?', 'function', 'def', 'func', 'fn'],
      [
        'How many different data types are used in this code?\nlet age = 25;\nlet name = "John";\nlet isStudent = true;',
        '3',
        '1',
        '2',
        '4',
      ],
      [
        'Which method displays output on the web page in the data type examples?',
        'document.write()',
        'console.read()',
        'alert.write()',
        'page.print()',
      ],
      [
        'Which keyword is used to declare the variables in the data type examples?',
        'let',
        'print',
        'dim',
        'def',
      ],
    ],
  },
  js_operators: {
    name: 'JavaScript: Operators',
    desc: 'Arithmetic, comparison, logical and more operators',
    color: '#a21caf',
    color2: '#e879f9',
    ink: '#ffffff',
    tag: 'OPR',
    q: [
      [
        'What are operators in JavaScript?',
        'Special symbols used to perform operations on variables and values',
        'Names given to variables',
        'Tags used to build a web page',
        'Notes written inside the code',
      ],
      ['How many types of JavaScript operators are listed in this lesson?', '10', '5', '7', '8'],
      [
        'What is the output?\nlet a = 10;\nlet b = 5;\nlet result = a + b;\ndocument.write("Addition = " + result);',
        'Addition = 15',
        'Addition = 105',
        'Addition = a + b',
        '15',
      ],
      [
        'Which operator is used to find the data type of a value or variable?',
        'typeof',
        'instanceof',
        'delete',
        'void',
      ],
      [
        'What is the output?\nlet name = "Arun";\nlet age = 20;\nlet result = true;\ndocument.write(typeof name + "<br>");\ndocument.write(typeof age + "<br>");\ndocument.write(typeof result);',
        'string, number, boolean (each on a new line)',
        'Arun, 20, true (each on a new line)',
        'name, age, result (each on a new line)',
        'Error',
      ],
      ['Which arithmetic operator returns the remainder?', '%', '/', '**', '*'],
      ['Which arithmetic operator calculates the power?', '**', '^', '%', '//'],
      [
        'What is the output?\nlet a = 20;\nlet b = 10;\ndocument.write("Division = " + (a / b));',
        'Division = 2',
        'Division = 0',
        'Division = 10',
        'Division = 200',
      ],
      ['What does a += 5 mean?', 'a = a + 5', 'a = 5', 'a = a - 5', 'a = a * 5'],
      [
        'What is the output?\nlet a = 20;\na += 5;\na -= 5;\na *= 2;\ndocument.write(a);',
        '40',
        '20',
        '25',
        '45',
      ],
      [
        'What is the output?\nlet a = 40;\na /= 2;\na %= 5;\ndocument.write(a);',
        '0',
        '5',
        '4',
        '20',
      ],
      [
        'Comparison operators return which kind of value?',
        'true or false',
        'Only numbers',
        'Only strings',
        'undefined',
      ],
      ['Which operator compares both the value and the data type?', '===', '==', '=', '!='],
      ['What is the output?\ndocument.write(10 == "10");', 'true', 'false', '10', 'Error'],
      ['What is the output?\ndocument.write(10 === "10");', 'false', 'true', '10', 'Error'],
      ['Which operator means strict not equal to?', '!==', '!=', '=!=', '!==='],
      [
        'The Logical AND operator (&&) returns true when ______.',
        'both conditions are true',
        'at least one condition is true',
        'both conditions are false',
        'the first condition is false',
      ],
      [
        'The Logical OR operator (||) returns true when ______.',
        'at least one condition is true',
        'both conditions are true',
        'all conditions are false',
        'no condition is checked',
      ],
      [
        'Which logical operator reverses the result of a condition?',
        '! (NOT)',
        '&& (AND)',
        '|| (OR)',
        '?? (Nullish)',
      ],
      [
        'What is the output?\nlet age = 20;\ndocument.write(age >= 18 && age <= 60);',
        'true',
        'false',
        '20',
        'Error',
      ],
      [
        'What is the output?\nlet age = 20;\ndocument.write(!(age >= 18));',
        'false',
        'true',
        '20',
        'Error',
      ],
      [
        'In post-increment (a++), the value is ______.',
        'used first and then increased',
        'increased first and then used',
        'decreased by 1',
        'multiplied by 2',
      ],
      ['What is the output?\nlet a = 10;\ndocument.write(++a);', '11', '10', '12', 'Error'],
      ['What is the output?\nlet a = 10;\ndocument.write(a++);', '10', '11', '12', 'Error'],
      [
        'Bitwise operators perform operations on which part of a number?',
        'Its binary representation',
        'Its decimal name',
        'Its text length',
        'Its colour value',
      ],
      ['What is the output?\nlet a = 5;\nlet b = 3;\ndocument.write(a & b);', '1', '7', '6', '8'],
      ['What is the output?\nlet a = 5;\nlet b = 3;\ndocument.write(a | b);', '7', '1', '6', '8'],
      ['What is the output?\nlet a = 5;\nlet b = 3;\ndocument.write(a ^ b);', '6', '1', '7', '2'],
      ['What is the output?\nlet a = 5;\ndocument.write(~a);', '-6', '-5', '6', '5'],
      [
        'Why is the conditional operator (? :) called the Ternary Operator?',
        'It uses three operands',
        'It has three symbols',
        'It works only with three numbers',
        'It runs three times',
      ],
      [
        'What is the output?\nlet age = 20;\nlet result = (age >= 18) ? "Eligible to Vote" : "Not Eligible to Vote";\ndocument.write(result);',
        'Eligible to Vote',
        'Not Eligible to Vote',
        'true',
        'Error',
      ],
      ['Which operator is used to join two or more strings?', '+', '&', '*', '.'],
      [
        'What is the output?\nlet firstName = "Arun";\nlet lastName = "Kumar";\ndocument.write(firstName + " " + lastName);',
        'Arun Kumar',
        'ArunKumar',
        'firstName lastName',
        'Error',
      ],
      [
        'What does the instanceof operator check?',
        'Whether an object belongs to a particular constructor',
        'The data type name of a value',
        'Whether a property exists in an object',
        'Whether a value is null',
      ],
      [
        'What is the output?\nlet name = "Arun";\ndocument.write(name instanceof String);',
        'false',
        'true',
        'Arun',
        'Error',
      ],
      [
        'What is the output?\nlet fruits = ["Apple", "Mango"];\ndocument.write(fruits instanceof Array);',
        'true',
        'false',
        'Apple',
        'Error',
      ],
      [
        'Which operator checks whether a property exists in an object?',
        'in',
        'typeof',
        'delete',
        'void',
      ],
      [
        'What is the output?\nlet student = { name: "Arun", age: 20 };\nconsole.log("name" in student);',
        'true',
        'false',
        'Arun',
        'Error',
      ],
      [
        'What is the output?\nlet student = { name: "Arun", age: 20 };\nconsole.log("mark" in student);',
        'false',
        'true',
        'undefined',
        'Error',
      ],
      ['Which operator removes a property from an object?', 'delete', 'remove', 'void', 'in'],
      [
        'What is the output?\nlet student = { name: "Arun", age: 20 };\ndelete student.age;\nconsole.log(student);',
        "{ name: 'Arun' }",
        '{ age: 20 }',
        "{ name: 'Arun', age: 20 }",
        '{ }',
      ],
      [
        'What is the purpose of the Optional Chaining operator (?.)?',
        'To access a property safely without an error when a value is null or undefined',
        'To join two strings',
        'To compare two values strictly',
        'To remove a property from an object',
      ],
      [
        'What is the output?\nlet student = { name: "Arun" };\nconsole.log(student.address?.city);',
        'undefined',
        'Error',
        'null',
        'Arun',
      ],
      [
        'What does the Nullish Coalescing operator (??) do?',
        'Gives a default value when the left side is null or undefined',
        'Joins two strings',
        'Checks if an object has a property',
        'Returns the data type of a value',
      ],
      [
        'What is the output?\nlet name = null;\nlet result = name ?? "Guest";\nconsole.log(result);',
        'Guest',
        'null',
        'undefined',
        'Error',
      ],
      [
        'What is the output?\nlet age = 0;\nconsole.log(age ?? 18);',
        '0',
        '18',
        'null',
        'undefined',
      ],
      [
        'What is the output?\nlet result = (10, 20, 30);\nconsole.log(result);',
        '30',
        '10',
        '20',
        '60',
      ],
      [
        'The comma operator evaluates expressions from left to right and returns ______.',
        'the value of the last expression',
        'the value of the first expression',
        'the sum of all expressions',
        'undefined',
      ],
      [
        'What is the output?\nlet result = void(10 + 20);\nconsole.log(result);',
        'undefined',
        '30',
        '10',
        'Error',
      ],
      ['What does the void operator return?', 'undefined', 'null', '0', 'The evaluated value'],
    ],
  },
  js_if: {
    name: 'JavaScript: Decision, Looping and Control Statements',
    desc: 'If, switch, loops, break, continue and return',
    color: '#5b21b6',
    color2: '#8b5cf6',
    ink: '#ffffff',
    tag: 'FLOW',
    q: [
      [
        'What is the purpose of an if statement?',
        'To check a condition',
        'To repeat code',
        'To create a variable',
        'To display an image',
      ],
      ['How many types of if conditions are commonly taught in JavaScript?', '4', '2', '3', '5'],
      [
        'Which statement executes code only when the condition is true?',
        'if',
        'for',
        'switch',
        'break',
      ],
      [
        'Which statement is used to execute one block when true and another block when false?',
        'if...else',
        'if',
        'for',
        'while',
      ],
      [
        'Which statement is used to check multiple conditions?',
        'if...else if...else',
        'if',
        'if...else',
        'break',
      ],
      [
        'What is a nested if?',
        'An if statement inside another if statement',
        'An if statement inside a loop',
        'A variable inside a function',
        'A loop inside a switch',
      ],
      ['Which symbol is used to check whether two values are equal?', '==', '=', '+', '%'],
      [
        'What is the output?\nlet age = 20;\nif (age >= 18) {\n  console.log("Adult");\n}',
        'Adult',
        'Minor',
        'Error',
        '20',
      ],
      [
        'What is the output?\nlet age = 16;\nif (age >= 18) {\n  console.log("Adult");\n} else {\n  console.log("Minor");\n}',
        'Minor',
        'Adult',
        '16',
        'Error',
      ],
      [
        'Which keyword is used when all previous conditions are false?',
        'else',
        'if',
        'else if',
        'break',
      ],
      [
        'What is the output?\nlet marks = 75;\nif (marks >= 90) {\n  console.log("A Grade");\n} else if (marks >= 60) {\n  console.log("B Grade");\n} else {\n  console.log("C Grade");\n}',
        'B Grade',
        'A Grade',
        'C Grade',
        'Error',
      ],
      [
        'Which statement is used to compare one value with multiple possible cases?',
        'switch',
        'if',
        'for',
        'while',
      ],
      ['Which keyword is used to stop a switch case?', 'break', 'stop', 'exit', 'continue'],
      [
        'Which keyword executes when no switch case matches?',
        'default',
        'else',
        'continue',
        'return',
      ],
      [
        'What is the output?\nlet day = 2;\nswitch (day) {\n  case 1:\n    console.log("Monday");\n    break;\n  case 2:\n    console.log("Tuesday");\n    break;\n  default:\n    console.log("Invalid Day");\n}',
        'Tuesday',
        'Monday',
        'Wednesday',
        'Invalid Day',
      ],
      [
        'What is a loop?',
        'A statement used to repeat code',
        'A statement used to stop code',
        'A statement used to create variables',
        'A statement used to add images',
      ],
      ['How many looping statements are covered in this lesson?', '5', '3', '4', '6'],
      [
        'Which loop is used to repeat code a specific number of times?',
        'for',
        'if',
        'switch',
        'return',
      ],
      [
        'Which loop checks the condition before executing the code?',
        'Both for and while',
        'do...while',
        'while',
        'None',
      ],
      ['Which loop executes the code at least once?', 'do...while', 'for', 'while', 'for...in'],
      [
        'Which loop is mainly used to access object properties or keys?',
        'for...in',
        'for',
        'while',
        'do...while',
      ],
      [
        'Which loop is used to access values from an array?',
        'for...of',
        'for...in',
        'if',
        'switch',
      ],
      [
        'What is the meaning of i++?',
        'Increase the value by 1',
        'Decrease the value by 1',
        'Multiply the value by 1',
        'Stop the loop',
      ],
      [
        'What is the output?\nfor (let i = 1; i <= 3; i++) {\n  console.log(i);\n}',
        '1 2 3',
        '1 2',
        '2 3 4',
        '3 2 1',
      ],
      [
        'Which part of a for loop checks the condition?',
        'Condition',
        'Initialization',
        'Increment',
        'Output',
      ],
      [
        'What is the output?\nlet i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i++;\n}',
        '1 2 3',
        '1 2',
        '2 3 4',
        '3 2 1',
      ],
      [
        'What happens if a while loop condition is false at the beginning?',
        'It does not execute',
        'It executes once',
        'It executes twice',
        'It creates an error always',
      ],
      [
        'What is the output?\nlet i = 5;\ndo {\n  console.log(i);\n} while (i < 3);',
        '5',
        'No output',
        '3',
        'Error',
      ],
      [
        'Which loop is suitable for displaying the keys of a student object?',
        'for...in',
        'for...of',
        'do...while',
        'switch',
      ],
      [
        'What is an object property?',
        'A key and its associated value',
        'A loop condition',
        'A comment',
        'A function call',
      ],
      [
        'What is the output?\nlet student = {\n  name: "Ram",\n  age: 20\n};\nfor (let key in student) {\n  console.log(key);\n}',
        'name age',
        'Ram 20',
        'student',
        'Error',
      ],
      [
        'What is the output?\nlet fruits = ["Apple", "Mango", "Orange"];\nfor (let fruit of fruits) {\n  console.log(fruit);\n}',
        'Apple Mango Orange',
        '1 2 3',
        'fruits',
        'Error',
      ],
      ['Which of the following is an iterable object?', 'Both a and b', 'Array', 'String', 'None'],
      [
        'What is the purpose of control statements?',
        'To control the flow of program execution',
        'To create images',
        'To design web pages',
        'To store files',
      ],
      ['How many main jump statements are covered in this lesson?', '3', '2', '4', '5'],
      [
        'Which of the following is a jump statement?',
        'All of the above',
        'break',
        'continue',
        'return',
      ],
      [
        'What is the purpose of the break statement?',
        'To stop a loop or switch statement',
        'To skip one iteration',
        'To create a variable',
        'To repeat a loop',
      ],
      [
        'What is the output?\nfor (let i = 1; i <= 5; i++) {\n  if (i == 3) {\n    break;\n  }\n  console.log(i);\n}',
        '1 2',
        '1 2 3',
        '1 2 3 4 5',
        '3 4 5',
      ],
      [
        'What is the purpose of the continue statement?',
        'To skip the current iteration',
        'To stop the complete program',
        'To create a function',
        'To stop the browser',
      ],
      [
        'What is the output?\nfor (let i = 1; i <= 5; i++) {\n  if (i == 3) {\n    continue;\n  }\n  console.log(i);\n}',
        '1 2 4 5',
        '1 2 3 4 5',
        '1 2 3',
        '3 4 5',
      ],
      [
        'What is the purpose of the return statement?',
        'To stop a function and send a value back',
        'To repeat a loop',
        'To create an object',
        'To skip an iteration',
      ],
      [
        'Which keyword is used to send a value from a function?',
        'return',
        'break',
        'continue',
        'switch',
      ],
      [
        'What is the output?\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(10, 20));',
        '30',
        '10',
        '20',
        'Error',
      ],
      [
        'What is the output?\nlet marks = 40;\nif (marks >= 50) {\n  console.log("Pass");\n} else {\n  console.log("Fail");\n}',
        'Fail',
        'Pass',
        '40',
        'Error',
      ],
      [
        'What is the output?\nfor (let i = 2; i <= 6; i += 2) {\n  console.log(i);\n}',
        '2 4 6',
        '1 2 3',
        '2 3 4 5 6',
        '6 4 2',
      ],
      [
        'What is the output?\nlet i = 1;\ndo {\n  console.log("Hello");\n  i++;\n} while (i <= 2);',
        'Hello Hello',
        'Hello',
        'No output',
        'Error',
      ],
      [
        'What is the output?\nlet colors = ["Red", "Blue"];\nfor (let color of colors) {\n  console.log(color);\n}',
        'Red Blue',
        '1 2',
        'colors',
        'Error',
      ],
      [
        'What is the output?\nlet x = 1;\nif (x == 1) {\n  if (x < 5) {\n    console.log("Welcome");\n  }\n}',
        'Welcome',
        'Hello',
        'Error',
        '1',
      ],
      [
        'What is the output?\nfunction square(num) {\n  return num * num;\n}\nconsole.log(square(5));',
        '25',
        '5',
        '10',
        '15',
      ],
      [
        'Which statement is correct?',
        'return sends a value back from a function',
        'break skips the current iteration',
        'continue stops the entire loop',
        'switch is a looping statement',
      ],
    ],
  },
  js_function: {
    name: 'JavaScript: Functions',
    desc: 'Declaration, arrow, callback, scope, recursion and more',
    color: '#db2777',
    color2: '#f9a8d4',
    ink: '#ffffff',
    tag: 'FN',
    q: [
      [
        'What is a function in JavaScript?',
        'A block of code designed to perform a specific task',
        'A variable that stores a number',
        'A type of loop',
        'A comment line',
      ],
      [
        'When does a function run?',
        'When the function is called',
        'As soon as it is declared',
        'When the browser is closed',
        'Only when it has parameters',
      ],
      ['Which keyword is used to create a function?', 'function', 'def', 'func', 'create'],
      [
        'In function functionName() { }, which part contains the function body?',
        '{ } (curly braces)',
        '( ) (parentheses)',
        '[ ] (square brackets)',
        '< > (angle brackets)',
      ],
      [
        'What is the output?\nfunction greet() {\n  console.log("Hello Students!");\n}\ngreet();',
        'Hello Students!',
        'greet',
        'Nothing is displayed',
        'Error',
      ],
      [
        'Which of these is a Function Declaration?',
        'function add(a, b) { return a + b; }',
        'let add = function(a, b) { return a + b; };',
        'let add = (a, b) => a + b;',
        'add(a, b);',
      ],
      [
        'What are parameters in a function?',
        'Variables that receive input values inside a function',
        'The actual values passed when the function is called',
        'The value sent back from a function',
        'The name of the function',
      ],
      [
        'What are arguments in a function call?',
        'The actual values passed to the function when it is called',
        'Variables that receive input values in the function definition',
        'The keywords that create a function',
        'The comments inside a function',
      ],
      [
        'What is the output?\nfunction add(a, b) {\n  let result = a + b;\n  console.log(result);\n}\nadd(10, 20);',
        '30',
        '1020',
        'a + b',
        'Error',
      ],
      [
        'What does the return statement do?',
        'Sends a value back from a function',
        'Starts a loop',
        'Declares a variable',
        'Creates a comment',
      ],
      [
        'What is the output?\nfunction add(a, b) {\n  return a + b;\n}\nlet result = add(10, 20);\nconsole.log(result);',
        '30',
        '1020',
        'undefined',
        'Error',
      ],
      [
        'What is a Function Expression?',
        'A function that is stored inside a variable',
        'A function that has no body',
        'A function that calls itself',
        'A function that uses three dots',
      ],
      [
        'What is the output?\nlet greet = function() {\n  console.log("Welcome Students!");\n};\ngreet();',
        'Welcome Students!',
        'greet',
        'undefined',
        'Error',
      ],
      ['Which symbol is used to write an Arrow Function?', '=>', '->', '==>', '::'],
      [
        'Which of these is a valid Arrow Function?',
        'let add = (a, b) => { return a + b; };',
        'let add = (a, b) -> { return a + b; };',
        'let add => (a, b) { return a + b; };',
        'let add = function => (a, b) { return a + b; };',
      ],
      [
        'What is the output?\nlet add = (a, b) => {\n  return a + b;\n};\nlet result = add(10, 20);\nconsole.log(result);',
        '30',
        '1020',
        'undefined',
        'Error',
      ],
      [
        'What is an Anonymous Function?',
        'A function that does not have a name',
        'A function that cannot be called',
        'A function that has many names',
        'A function that has no return value',
      ],
      [
        'What is the output?\nlet message = function() {\n  console.log("Hello JavaScript!");\n};\nmessage();',
        'Hello JavaScript!',
        'message',
        'undefined',
        'Error',
      ],
      [
        'What is a Callback Function?',
        'A function passed as an argument to another function',
        'A function that returns a number',
        'A function with default values',
        'A function that has no parameters',
      ],
      [
        'What is the output?\nfunction greet() {\n  console.log("Hello Students!");\n}\nfunction process(callback) {\n  callback();\n}\nprocess(greet);',
        'Hello Students!',
        'process',
        'callback',
        'Error',
      ],
      [
        'What does a Default Parameter do?',
        'Gives a default value when no argument is passed',
        'Stops the function',
        'Returns the last value',
        'Collects all arguments in an array',
      ],
      [
        'What is the output?\nfunction greet(name = "Student") {\n  console.log("Hello " + name);\n}\ngreet();',
        'Hello Student',
        'Hello undefined',
        'Hello',
        'Error',
      ],
      [
        'What does a Rest Parameter (...) allow a function to do?',
        'Accept any number of arguments',
        'Accept only one argument',
        'Accept only string arguments',
        'Call itself',
      ],
      [
        'A Rest Parameter stores the arguments in a(n) ______.',
        'array',
        'string',
        'Boolean',
        'Symbol',
      ],
      [
        'What is the output?\nfunction add(...numbers) {\n  let total = 0;\n  for (let number of numbers) {\n    total = total + number;\n  }\n  return total;\n}\nconsole.log(add(10, 20, 30, 40));',
        '100',
        '10',
        '40',
        'Error',
      ],
      [
        'What does scope determine?',
        'Where a variable can be accessed in a program',
        'How fast a program runs',
        'How many functions a program has',
        'The colour of the output',
      ],
      [
        'A variable declared inside a function can be accessed ______.',
        'only inside that function',
        'anywhere in the program',
        'only outside the function',
        'only in other functions',
      ],
      [
        'What is the output?\nlet name = "John";\nfunction greet() {\n  console.log("Hello " + name);\n}\ngreet();\nconsole.log(name);',
        'Hello John and John on separate lines',
        'Hello name and name on separate lines',
        'Hello John only',
        'Error',
      ],
      [
        'Where can a let variable declared inside a { } block be accessed?',
        'Only inside that block',
        'Anywhere in the program',
        'Only outside the block',
        'Only inside functions',
      ],
      [
        'What is a Nested Function?',
        'A function defined inside another function',
        'A function that calls itself',
        'A function stored in a variable',
        'A function passed as an argument',
      ],
      [
        'What is the output?\nfunction outer() {\n  console.log("Outer Function");\n  function inner() {\n    console.log("Inner Function");\n  }\n  inner();\n}\nouter();',
        'Outer Function and Inner Function on separate lines',
        'Inner Function and Outer Function on separate lines',
        'Outer Function only',
        'Error',
      ],
      [
        'What is a Recursive Function?',
        'A function that calls itself until a condition is met',
        'A function defined inside another function',
        'A function that has no name',
        'A function that runs only once',
      ],
      [
        'What is the output?\nfunction factorial(n) {\n  if (n == 1) {\n    return 1;\n  }\n  return n * factorial(n - 1);\n}\nlet result = factorial(5);\nconsole.log(result);',
        '120',
        '25',
        '15',
        'Error',
      ],
      [
        'In the factorial function, what is the purpose of if (n == 1) { return 1; }?',
        'It stops the recursion',
        'It starts the recursion',
        'It declares the variable n',
        'It prints the result',
      ],
      [
        'What is a Higher-Order Function?',
        'A function that takes another function as an argument or returns a function',
        'A function that has more than ten parameters',
        'A function that is stored only in an array',
        'A function that always returns a number',
      ],
      [
        'What does IIFE stand for?',
        'Immediately Invoked Function Expression',
        'Internal Inline Function Execution',
        'Immediately Included Function Element',
        'Indirectly Invoked Function Expression',
      ],
      [
        'What is an IIFE?',
        'A function that is created and executed immediately',
        'A function that runs after five seconds',
        'A function that is never executed',
        'A function that always returns a Promise',
      ],
      [
        'What is the output?\n(function() {\n  console.log("Function executed immediately");\n})();',
        'Function executed immediately',
        'Nothing is displayed',
        'undefined',
        'Error',
      ],
      [
        'What does it mean that functions are first-class values in JavaScript?',
        'They can be stored in variables, passed as arguments and returned from functions',
        'They always run before other code',
        'They can never be changed',
        'They are faster than variables',
      ],
      [
        'What is the output?\nlet greet = function() {\n  return "Hello Students!";\n};\nconsole.log(greet());',
        'Hello Students!',
        'greet',
        'function',
        'Error',
      ],
      [
        'Which methods are mainly used to control the this value when calling a function?',
        'call(), apply() and bind()',
        'map(), filter() and reduce()',
        'push(), pop() and shift()',
        'alert(), prompt() and confirm()',
      ],
      [
        'How does call() pass arguments to a function?',
        'Individually, separated by commas',
        'As an array',
        'As an object',
        'It cannot pass arguments',
      ],
      [
        'How does apply() pass arguments to a function?',
        'As an array',
        'Individually, separated by commas',
        'As a string',
        'It cannot pass arguments',
      ],
      [
        'What does bind() do?',
        'Creates a new function that can be called later',
        'Calls the function immediately',
        'Deletes the function',
        'Converts a function to a string',
      ],
      [
        'What is the output?\nlet student = { name: "Ram" };\nfunction greet(age) {\n  console.log("Name: " + this.name);\n  console.log("Age: " + age);\n}\ngreet.call(student, 20);',
        'Name: Ram and Age: 20 on separate lines',
        'Name: undefined and Age: 20 on separate lines',
        'Name: student and Age: 20 on separate lines',
        'Error',
      ],
      [
        'Which symbol is added after the function keyword to create a Generator Function?',
        '*',
        '&',
        '#',
        '@',
      ],
      [
        'Which keyword pauses a Generator Function so it can resume later?',
        'yield',
        'pause',
        'stop',
        'wait',
      ],
      [
        'What is the output?\nfunction* numbers() {\n  yield 1;\n  yield 2;\n  yield 3;\n}\nlet result = numbers();\nconsole.log(result.next().value);\nconsole.log(result.next().value);\nconsole.log(result.next().value);',
        '1, 2, 3 (each on a new line)',
        '3, 3, 3 (each on a new line)',
        '1 only',
        'Error',
      ],
      [
        'What does an Async Function always return?',
        'A Promise',
        'A string',
        'A number',
        'An array',
      ],
      [
        'What is the output?\nasync function greet() {\n  return "Hello Students!";\n}\ngreet().then(function(message) {\n  console.log(message);\n});',
        'Hello Students!',
        'Promise',
        'undefined',
        'Error',
      ],
    ],
  },
});

/* ===== questions2.js ===== */
// MORE SUBJECTS. Same format: [question, CORRECT answer, wrong 1, wrong 2, wrong 3]
Object.assign(QUIZ, {
  excel: {
    name: 'Advanced Excel',
    desc: 'Formulas, pivot tables and data tools',
    color: '#11998e',
    color2: '#38ef7d',
    ink: '#ffffff',
    tag: 'XLS',
    q: [
      [
        'Which function looks up a value in the first column of a table and returns a value from another column?',
        'VLOOKUP',
        'MATCH',
        'COUNTIF',
        'SUMIF',
      ],
      ['In VLOOKUP, which last argument forces an exact match?', 'FALSE', 'TRUE', '1', 'EXACT'],
      [
        'Which newer function can look up values to the left and is more flexible than VLOOKUP?',
        'XLOOKUP',
        'HLOOKUP',
        'LOOKUPLEFT',
        'SEARCH',
      ],
      [
        'Which function returns the position of a value in a range?',
        'MATCH',
        'FIND',
        'INDEX',
        'OFFSET',
      ],
      [
        'Which function adds cells that meet one condition?',
        'SUMIF',
        'SUM',
        'COUNTIF',
        'AVERAGEIF',
      ],
      [
        'Which function counts cells that meet several conditions?',
        'COUNTIFS',
        'COUNTIF',
        'COUNTA',
        'COUNT',
      ],
      [
        'Which function returns one value if a test is true and another if it is false?',
        'IF',
        'AND',
        'CHOOSE',
        'NOT',
      ],
      [
        'Which function returns TRUE only when all its conditions are true?',
        'AND',
        'OR',
        'NOT',
        'XOR',
      ],
      [
        'Which tool summarises large data by dragging fields into rows, columns and values?',
        'PivotTable',
        'Goal Seek',
        'Solver',
        'Scenario Manager',
      ],
      [
        'Which feature finds the input value needed to reach a target result?',
        'Goal Seek',
        'Flash Fill',
        'Slicer',
        'Subtotal',
      ],
      [
        'Which feature filters a PivotTable using clickable buttons?',
        'Slicer',
        'Sparkline',
        'Subtotal',
        'Freeze Panes',
      ],
      [
        'Which key switches between relative and absolute references while editing a formula?',
        'F4',
        'F2',
        'F5',
        'F12',
      ],
      [
        'What type of reference is $A$1?',
        'Absolute reference',
        'Relative reference',
        'Mixed reference',
        'Circular reference',
      ],
      [
        'Which function joins text from many cells using a separator?',
        'TEXTJOIN',
        'CONCATENATE',
        'MERGE',
        'JOIN',
      ],
      [
        'Which feature restricts the type of data a user can enter in a cell?',
        'Data Validation',
        'Conditional Formatting',
        'Filter',
        'Cell Styles',
      ],
      [
        'Which feature changes cell formatting automatically based on the cell value?',
        'Conditional Formatting',
        'Data Validation',
        'Format Painter',
        'Cell Styles',
      ],
      ['What records and replays repeated steps in Excel?', 'Macro', 'Template', 'Filter', 'Pivot'],
      ['Which programming language is used to write Excel macros?', 'VBA', 'Java', 'SQL', 'C#'],
      ['Which function removes extra spaces from text?', 'TRIM', 'CLEAN', 'LEN', 'REPLACE'],
      ['Which function returns the current date and time?', 'NOW', 'TODAY', 'DATE', 'TIME'],
    ],
  },
  dca: {
    name: 'DCA: Word, Excel, PowerPoint',
    desc: 'MS Office combined for DCA students',
    color: '#ee0979',
    color2: '#ff6a00',
    ink: '#ffffff',
    tag: 'DCA',
    q: [
      ['What is the default file extension of a Word document?', '.docx', '.xlsx', '.pptx', '.txt'],
      [
        'Which shortcut makes selected text bold in Word?',
        'Ctrl + B',
        'Ctrl + I',
        'Ctrl + U',
        'Ctrl + K',
      ],
      [
        'Which Word feature sends one letter to many people using a data list?',
        'Mail Merge',
        'Track Changes',
        'Macros',
        'Styles',
      ],
      [
        'Which Word feature shows edits made by reviewers?',
        'Track Changes',
        'Spell Check',
        'Page Break',
        'Header',
      ],
      [
        'Which tab in Word has the Table, Picture and Header options?',
        'Insert',
        'Home',
        'Review',
        'View',
      ],
      ['What is the default page orientation in Word?', 'Portrait', 'Landscape', 'Square', 'Wide'],
      [
        'What is the default file extension of an Excel workbook?',
        '.xlsx',
        '.docx',
        '.pptx',
        '.csv',
      ],
      ['A formula in Excel normally starts with which symbol?', '=', '#', '@', '&'],
      [
        'What is the intersection of a row and a column called in Excel?',
        'Cell',
        'Range',
        'Sheet',
        'Table',
      ],
      ['Which Excel function adds numbers in a range?', 'SUM', 'COUNT', 'TOTAL', 'ADDALL'],
      [
        'Which chart best shows parts of a whole?',
        'Pie chart',
        'Line chart',
        'Scatter chart',
        'Histogram',
      ],
      [
        'What is the default file extension of a PowerPoint presentation?',
        '.pptx',
        '.docx',
        '.xlsx',
        '.pdf',
      ],
      [
        'Which PowerPoint view shows all slides as thumbnails so you can rearrange them?',
        'Slide Sorter',
        'Notes Page',
        'Reading View',
        'Outline',
      ],
      [
        'Which tab applies effects such as Fade or Push between slides?',
        'Transitions',
        'Animations',
        'Design',
        'Review',
      ],
      ['Which key starts a slide show from the first slide?', 'F5', 'F2', 'F7', 'F12'],
      [
        'Which PowerPoint feature controls the common fonts and layout of all slides?',
        'Slide Master',
        'Notes Master',
        'Handout',
        'Comments',
      ],
      [
        'Which shortcut undoes the last action in Word, Excel and PowerPoint?',
        'Ctrl + Z',
        'Ctrl + Y',
        'Ctrl + X',
        'Ctrl + U',
      ],
      [
        'Which option pastes an Excel chart into PowerPoint so it updates with the Excel file?',
        'Paste Link',
        'Format Painter',
        'Find and Replace',
        'AutoSave',
      ],
      [
        'Which shortcut saves a file in all MS Office programs?',
        'Ctrl + S',
        'Ctrl + P',
        'Ctrl + N',
        'Ctrl + O',
      ],
      [
        'What does DCA stand for?',
        'Diploma in Computer Applications',
        'Digital Computer Architecture',
        'Data Control Application',
        'Desktop Computing Assistant',
      ],
    ],
  },
  python: {
    name: 'Python',
    desc: 'Basics of Python programming',
    color: '#8e2de2',
    color2: '#4a00e0',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      [
        'Which function prints output on the screen in Python?',
        'print()',
        'echo()',
        'printf()',
        'display()',
      ],
      ['What is the file extension of a Python program?', '.py', '.pt', '.python', '.pyt'],
      ['Which symbol starts a single-line comment in Python?', '#', '//', '/*', '--'],
      ['What is the data type of [1, 2, 3]?', 'list', 'tuple', 'dict', 'set'],
      ['Which of these is immutable?', 'tuple', 'list', 'dict', 'set'],
      ['Which keyword defines a function?', 'def', 'function', 'fun', 'define'],
      ['What is the output of len("Python")?', '6', '5', '7', 'Error'],
      ['What is the type of 3.14?', 'float', 'int', 'double', 'decimal'],
      ['Which operator performs floor division?', '//', '/', '%', '**'],
      ['What is the value of 2 ** 3?', '8', '6', '5', '9'],
      [
        'Which loop runs the numbers 0 to 4?',
        'for i in range(5):',
        'for i in range(1, 5):',
        'for i = 0 to 4:',
        'loop i in 5:',
      ],
      ['Which keyword means "else if" in Python?', 'elif', 'else if', 'elseif', 'otherwise'],
      [
        'What does a dictionary store?',
        'Key-value pairs',
        'Only numbers',
        'Only text',
        'Sorted lists only',
      ],
      ['Which function reads input from the user?', 'input()', 'scan()', 'read()', 'get()'],
      [
        'Which method adds an item to the end of a list?',
        'append()',
        'add()',
        'push()',
        'insert_end()',
      ],
      [
        'Which function converts the string "10" to an integer?',
        'int()',
        'str()',
        'float()',
        'num()',
      ],
      [
        'What defines a block of code in Python?',
        'Indentation',
        'Curly braces',
        'Semicolons',
        'Parentheses',
      ],
      ['Which keyword imports a module?', 'import', 'include', 'using', 'require'],
      ['What is the output of print("Hi" * 3)?', 'HiHiHi', 'Hi 3', 'Hi*3', 'Error'],
      ['Which is a logical operator in Python?', 'and', '&&', '||', '!'],
    ],
  },
  c: {
    name: 'C Language',
    desc: 'C programming fundamentals',
    color: '#00c6ff',
    color2: '#0072ff',
    ink: '#ffffff',
    tag: 'C',
    q: [
      [
        'Who developed the C language?',
        'Dennis Ritchie',
        'Bjarne Stroustrup',
        'James Gosling',
        'Guido van Rossum',
      ],
      [
        'Which header file is needed for printf() and scanf()?',
        'stdio.h',
        'string.h',
        'math.h',
        'stdlib.h',
      ],
      [
        'Which function is the starting point of every C program?',
        'main()',
        'start()',
        'begin()',
        'run()',
      ],
      ['Which format specifier prints an integer?', '%d', '%f', '%c', '%s'],
      ['Which format specifier prints a float?', '%f', '%d', '%c', '%s'],
      ['Which format specifier prints a single character?', '%c', '%d', '%f', '%s'],
      ['Which operator gives the address of a variable?', '&', '*', '#', '@'],
      [
        'Which statement declares an integer variable x?',
        'int x;',
        'integer x;',
        'x int;',
        'var x;',
      ],
      [
        'Every statement in C ends with which symbol?',
        'Semicolon ;',
        'Colon :',
        'Full stop .',
        'Comma ,',
      ],
      ['Which function reads input from the keyboard?', 'scanf()', 'input()', 'read()', 'get()'],
      [
        'Which loop checks its condition after running the body once?',
        'do-while',
        'while',
        'for',
        'foreach',
      ],
      ['Which keyword ends a case in a switch statement?', 'break', 'stop', 'exit', 'end'],
      ['What is the index of the first element of an array in C?', '0', '1', '-1', '2'],
      ['Which operator is used to access the value a pointer points to?', '*', '&', '->', '#'],
      [
        'Which function finds the length of a string?',
        'strlen()',
        'length()',
        'strcount()',
        'size()',
      ],
      [
        'Which keyword declares a variable whose value cannot change?',
        'const',
        'final',
        'static',
        'fixed',
      ],
      ['Which symbol starts a single-line comment in C99 and later?', '//', '#', '--', '%%'],
      ['Which function allocates memory dynamically?', 'malloc()', 'alloc()', 'new()', 'create()'],
      [
        'What does the expression x++ do?',
        'Increases x by 1',
        'Doubles x',
        'Decreases x by 1',
        'Adds 2 to x',
      ],
      [
        'Which data type stores a decimal number with single precision?',
        'float',
        'int',
        'char',
        'long',
      ],
    ],
  },
  cpp: {
    name: 'C++',
    desc: 'Object-oriented programming in C++',
    color: '#f857a6',
    color2: '#ff5858',
    ink: '#ffffff',
    tag: 'C++',
    q: [
      [
        'Who developed C++?',
        'Bjarne Stroustrup',
        'Dennis Ritchie',
        'James Gosling',
        'Guido van Rossum',
      ],
      [
        'Which header file is needed for cout and cin?',
        'iostream',
        'stdio.h',
        'conio.h',
        'stream.h',
      ],
      ['Which operator is used with cout?', '<<', '>>', '->', '::'],
      ['Which operator is used with cin?', '>>', '<<', '=>', '::'],
      ['What is the file extension of a C++ program?', '.cpp', '.c', '.cp', '.cplus'],
      ['Which keyword creates a class?', 'class', 'struct only', 'object', 'define'],
      [
        'What is encapsulation?',
        'Wrapping data and functions together in a class',
        'Creating many functions with the same name',
        'One class using the properties of another',
        'Hiding the main function',
      ],
      [
        'What is inheritance?',
        'A class acquiring the properties of another class',
        'Wrapping data in a class',
        'Using the same function name many times',
        'Deleting an object',
      ],
      [
        'Which access specifier makes members available to all code?',
        'public',
        'private',
        'protected',
        'hidden',
      ],
      [
        'Which special function runs automatically when an object is created?',
        'Constructor',
        'Destructor',
        'Main',
        'Friend',
      ],
      [
        'Which special function runs when an object is destroyed?',
        'Destructor',
        'Constructor',
        'Inline',
        'Virtual',
      ],
      ['Which symbol is placed before the class name in a destructor?', '~', '!', '#', '&'],
      ['Which operator allocates memory dynamically in C++?', 'new', 'malloc', 'alloc', 'create'],
      ['Which operator frees memory allocated with new?', 'delete', 'free', 'remove', 'destroy'],
      [
        'What is it called when many functions share a name but have different parameters?',
        'Function overloading',
        'Inheritance',
        'Encapsulation',
        'Recursion',
      ],
      [
        'Which OOP concept lets one function call behave differently for different classes?',
        'Polymorphism',
        'Abstraction',
        'Encapsulation',
        'Iteration',
      ],
      ['What is the scope resolution operator?', '::', '->', '.', '&&'],
      [
        'Which keyword starts a block that may throw an exception?',
        'try',
        'catch only',
        'throw only',
        'test',
      ],
      ['Which STL container is a dynamic array?', 'vector', 'map', 'stack', 'queue'],
      [
        'Which line declares a reference r to the variable x?',
        'int &r = x;',
        'int *r = x;',
        'int r& = x;',
        'ref int r = x;',
      ],
    ],
  },
});

/* ===== questions3.js ===== */
// EXTRA QUESTIONS: brings every subject to 100 questions, and sets the blue colour theme for all subjects.
// Same format: [question, CORRECT answer, wrong 1, wrong 2, wrong 3]
(function () {
  var add = {
    excel: [
      ['Which function returns the average of numbers?', 'AVERAGE', 'MEAN', 'AVG', 'MIDDLE'],
      ['Which function returns the largest value in a range?', 'MAX', 'HIGH', 'TOP', 'BIG'],
      ['Which function returns the smallest value in a range?', 'MIN', 'LEAST', 'BOTTOM', 'LOWEST'],
      [
        'Which function counts only the cells that contain numbers?',
        'COUNT',
        'COUNTA',
        'COUNTBLANK',
        'LEN',
      ],
      ['Which function counts all non-empty cells?', 'COUNTA', 'COUNT', 'COUNTBLANK', 'TOTAL'],
      ['Which function counts empty cells in a range?', 'COUNTBLANK', 'COUNTA', 'COUNT', 'BLANKS'],
      [
        'Which function rounds a number to a given number of digits?',
        'ROUND',
        'RND',
        'ROUNDOFF',
        'DECIMAL',
      ],
      ['Which function returns the integer part by rounding down?', 'INT', 'MOD', 'ABS', 'SIGN'],
      ['Which function returns the remainder after division?', 'MOD', 'DIV', 'REM', 'SPLIT'],
      [
        'Which function returns the absolute value of a number?',
        'ABS',
        'POSITIVE',
        'ABSOLUTE',
        'PLUS',
      ],
      ['Which function raises a number to a power?', 'POWER', 'RAISE', 'PWR', 'EXPO'],
      ['Which function returns the square root?', 'SQRT', 'ROOT', 'SQR', 'RADIX'],
      ['Which function multiplies all given numbers?', 'PRODUCT', 'MULTIPLY', 'MUL', 'TIMES'],
      [
        'Which function multiplies matching items of ranges and adds them?',
        'SUMPRODUCT',
        'SUMMUL',
        'PRODSUM',
        'MULTISUM',
      ],
      ['Which function extracts characters from the left of text?', 'LEFT', 'MID', 'FIRST', 'HEAD'],
      [
        'Which function extracts characters from the right of text?',
        'RIGHT',
        'END',
        'LAST',
        'TAIL',
      ],
      [
        'Which function extracts characters from the middle of text?',
        'MID',
        'CENTER',
        'MIDDLE',
        'SUBSTR',
      ],
      [
        'Which function returns the number of characters in text?',
        'LEN',
        'SIZE',
        'LENGTH',
        'CHARS',
      ],
      ['Which function converts text to uppercase?', 'UPPER', 'UCASE', 'CAPS', 'TOUPPER'],
      [
        'Which function capitalises the first letter of every word?',
        'PROPER',
        'TITLE',
        'CAPITAL',
        'FIRSTCAP',
      ],
      ['Which function converts text to lowercase?', 'LOWER', 'LCASE', 'SMALLCASE', 'DOWN'],
      [
        'Which function finds the position of text and is case-sensitive?',
        'FIND',
        'SEARCH',
        'LOCATE',
        'POSITION',
      ],
      [
        'Which function replaces specific old text with new text anywhere in a string?',
        'SUBSTITUTE',
        'REPLACE',
        'CHANGE',
        'SWAP',
      ],
      ['Which operator joins text values in a formula?', '&', '+', '#', '.'],
      ["Which function returns only today's date?", 'TODAY', 'NOW', 'CURDATE', 'DATENOW'],
      [
        'Which function builds a date from year, month and day numbers?',
        'DATE',
        'TODAY',
        'MAKEDATE',
        'DAYS',
      ],
      [
        'Which function returns the day of the month from a date?',
        'DAY',
        'DATE',
        'DAYNUM',
        'DAYOF',
      ],
      ['Which function returns the month number from a date?', 'MONTH', 'MON', 'MTH', 'DATEMONTH'],
      ['Which function returns the year from a date?', 'YEAR', 'YR', 'GETYEAR', 'DATEYEAR'],
      [
        'Which function returns the day of the week as a number?',
        'WEEKDAY',
        'DAYOFWEEK',
        'WEEKDAYS',
        'DAYNO',
      ],
      [
        'Which function counts working days between two dates?',
        'NETWORKDAYS',
        'WORKDAYS',
        'DAYSBETWEEN',
        'BUSINESSDAYS',
      ],
      [
        'Which function finds the difference between two dates in years, months or days?',
        'DATEDIF',
        'DATEDIFF',
        'DAYSDIFF',
        'DIFFDATE',
      ],
      [
        'Which function adds a number of months to a date?',
        'EDATE',
        'ADDMONTH',
        'MONTHADD',
        'DATEADD',
      ],
      [
        'Which function returns the last day of a month?',
        'EOMONTH',
        'MONTHEND',
        'LASTDAY',
        'ENDMONTH',
      ],
      ['Which function returns TRUE if a cell is empty?', 'ISBLANK', 'ISEMPTY', 'EMPTY', 'ISNULL'],
      [
        'Which function returns TRUE if a cell contains a number?',
        'ISNUMBER',
        'ISNUM',
        'NUMERIC',
        'ISDIGIT',
      ],
      [
        'Which function returns a custom value when a formula gives an error?',
        'IFERROR',
        'ONERROR',
        'IFFAIL',
        'TRYCATCH',
      ],
      [
        'Which function checks many conditions in order without nesting IFs?',
        'IFS',
        'MULTIIF',
        'SWITCHIF',
        'CASEIF',
      ],
      ['Which function returns TRUE if any one condition is true?', 'OR', 'AND', 'ANY', 'EITHER'],
      ['Which function reverses a logical value?', 'NOT', 'NEG', 'REVERSE', 'FLIP'],
      [
        'Which function returns the value at a given row and column of a range?',
        'INDEX',
        'CHOOSE',
        'LOOKUP',
        'TRANSPOSE',
      ],
      [
        'Which combination is a popular alternative to VLOOKUP?',
        'INDEX and MATCH',
        'SUM and IF',
        'LEFT and RIGHT',
        'COUNT and AVERAGE',
      ],
      [
        'Which function looks up a value across the top row of a table?',
        'HLOOKUP',
        'VLOOKUP',
        'ROWLOOKUP',
        'TOPLOOKUP',
      ],
      [
        'Which function adds cells that meet several conditions?',
        'SUMIFS',
        'SUMALL',
        'SUMMULTI',
        'MULTISUM',
      ],
      [
        'Which function averages cells that meet a condition?',
        'AVERAGEIF',
        'AVGIF',
        'MEANIF',
        'IFAVERAGE',
      ],
      [
        'Which function returns the k-th largest value in a range?',
        'LARGE',
        'TOPK',
        'RANKK',
        'BIGGEST',
      ],
      [
        'Which function gives the rank of a number in a list?',
        'RANK',
        'ORDER',
        'POSITION',
        'LEVEL',
      ],
      [
        'Which function returns the middle value of a data set?',
        'MEDIAN',
        'MIDDLE',
        'CENTRAL',
        'MID',
      ],
      [
        'Which function returns the most frequently occurring value?',
        'MODE',
        'COMMON',
        'FREQ',
        'TOPVALUE',
      ],
      [
        'Which function converts text that looks like a number into a real number?',
        'VALUE',
        'NUMBER',
        'TONUM',
        'NUM',
      ],
      [
        'Which function formats a number as text using a pattern?',
        'TEXT',
        'FORMAT',
        'STR',
        'NUMFORMAT',
      ],
      [
        'Which shortcut inserts the AutoSum formula?',
        'Alt + =',
        'Ctrl + =',
        'Shift + =',
        'Alt + S',
      ],
      [
        'Which shortcut selects the entire column of the active cell?',
        'Ctrl + Space',
        'Shift + Space',
        'Alt + Space',
        'Ctrl + K',
      ],
      [
        'Which shortcut selects the entire row of the active cell?',
        'Shift + Space',
        'Ctrl + Space',
        'Ctrl + R',
        'Alt + R',
      ],
      [
        "Which shortcut enters today's date in a cell?",
        'Ctrl + ;',
        'Ctrl + D',
        'Alt + ;',
        'Ctrl + T',
      ],
      [
        'Which shortcut fills the cell above into the selected cell?',
        'Ctrl + D',
        'Ctrl + F',
        'Ctrl + J',
        'Ctrl + U',
      ],
      ['Which shortcut opens Find and Replace?', 'Ctrl + H', 'Ctrl + J', 'Ctrl + K', 'Ctrl + M'],
      ['Which key puts the active cell in edit mode?', 'F2', 'F1', 'F3', 'F7'],
      [
        'Which shortcut starts a new line inside the same cell?',
        'Alt + Enter',
        'Ctrl + Enter',
        'Shift + Enter',
        'Tab',
      ],
      [
        'Which shortcut inserts a Table from selected data?',
        'Ctrl + T',
        'Ctrl + M',
        'Ctrl + Y',
        'Ctrl + J',
      ],
      [
        'Which feature keeps the top row visible while scrolling down?',
        'Freeze Panes',
        'Split Cell',
        'Hide Row',
        'Protect Sheet',
      ],
      [
        'Which feature joins several cells into one larger cell?',
        'Merge & Center',
        'Wrap Text',
        'Text to Columns',
        'Flash Fill',
      ],
      [
        'Which feature splits text in one column into several columns?',
        'Text to Columns',
        'Merge Cells',
        'Consolidate',
        'Transpose',
      ],
      [
        'Which feature fills a pattern automatically after you type an example?',
        'Flash Fill',
        'Goal Seek',
        'Subtotal',
        'Scenario Manager',
      ],
      [
        'Which feature deletes repeated rows from a list?',
        'Remove Duplicates',
        'Delete Filter',
        'Clear Rules',
        'Group Rows',
      ],
      [
        'Which feature shows only the rows that meet a condition?',
        'AutoFilter',
        'Merge',
        'Protect',
        'Group',
      ],
      ['Which tab contains the PivotTable button?', 'Insert', 'Home', 'Formulas', 'View'],
      ['Which tab contains Data Validation?', 'Data', 'Insert', 'Review', 'Home'],
      [
        'Which feature locks cells so they cannot be changed, with a password?',
        'Protect Sheet',
        'Freeze Panes',
        'Group',
        'Hide',
      ],
      [
        'Which feature shows a tiny trend chart inside a single cell?',
        'Sparklines',
        'Slicers',
        'Timeline',
        'Subtotal',
      ],
      [
        'Which chart is best for showing a trend over time?',
        'Line chart',
        'Pie chart',
        'Doughnut chart',
        'Treemap chart',
      ],
      [
        'Which PivotTable feature groups dates into months, quarters and years?',
        'Group',
        'Slicer',
        'Sort',
        'Filter',
      ],
      [
        'Which tool lets you compare several what-if scenarios?',
        'Scenario Manager',
        'Goal Seek',
        'Freeze Panes',
        'Slicer',
      ],
      [
        'Which add-in solves optimisation problems with several variables?',
        'Solver',
        'Flash Fill',
        'Power View',
        'Sparkline',
      ],
      [
        'Which tool imports, cleans and transforms data from outside sources?',
        'Power Query',
        'Power Cell',
        'Power Chart',
        'Power Merge',
      ],
      [
        'What is a named range?',
        'A group of cells given a custom name',
        'A hidden sheet',
        'A chart title',
        'A saved macro',
      ],
      [
        'What does the error #DIV/0! mean?',
        'Division by zero',
        'Invalid cell reference',
        'Wrong value type',
        'Name not recognised',
      ],
      [
        'What does the error #N/A mean?',
        'Value is not available',
        'Division by zero',
        'Invalid cell reference',
        'Number is too large',
      ],
      [
        'What does the error #REF! mean?',
        'The cell reference is invalid',
        'Division by zero',
        'Value not available',
        'Wrong argument type',
      ],
      [
        'What does the error #NAME? mean?',
        'Excel does not recognise a function or name',
        'Division by zero',
        'Value not available',
        'Cell reference deleted',
      ],
    ],
    dca: [
      [
        'Which shortcut makes selected text italic in Word?',
        'Ctrl + I',
        'Ctrl + B',
        'Ctrl + U',
        'Ctrl + T',
      ],
      ['Which shortcut underlines selected text?', 'Ctrl + U', 'Ctrl + L', 'Ctrl + I', 'Ctrl + N'],
      [
        'Which shortcut selects all content in a document?',
        'Ctrl + A',
        'Ctrl + S',
        'Ctrl + L',
        'Ctrl + E',
      ],
      [
        'Which shortcut copies the selected content?',
        'Ctrl + C',
        'Ctrl + X',
        'Ctrl + V',
        'Ctrl + P',
      ],
      ['Which shortcut cuts the selected content?', 'Ctrl + X', 'Ctrl + C', 'Ctrl + Z', 'Ctrl + K'],
      ['Which shortcut pastes copied content?', 'Ctrl + V', 'Ctrl + P', 'Ctrl + B', 'Ctrl + W'],
      ['Which shortcut opens the Print dialog?', 'Ctrl + P', 'Ctrl + O', 'Ctrl + Q', 'Ctrl + R'],
      [
        'Which shortcut centres a paragraph in Word?',
        'Ctrl + E',
        'Ctrl + C',
        'Ctrl + M',
        'Ctrl + J',
      ],
      [
        'Which shortcut justifies a paragraph in Word?',
        'Ctrl + J',
        'Ctrl + L',
        'Ctrl + R',
        'Ctrl + E',
      ],
      [
        'Which shortcut right-aligns a paragraph in Word?',
        'Ctrl + R',
        'Ctrl + L',
        'Ctrl + E',
        'Ctrl + T',
      ],
      ['Which key starts the spelling and grammar check in Word?', 'F7', 'F5', 'F9', 'F12'],
      ['Which key opens the Save As dialog in Word?', 'F12', 'F10', 'F11', 'F9'],
      [
        'Which Word tab contains Margins, Orientation and Size?',
        'Layout',
        'Review',
        'Insert',
        'References',
      ],
      [
        'Which group of the Insert tab adds page numbers in Word?',
        'Header & Footer',
        'Text',
        'Symbols',
        'Illustrations',
      ],
      [
        'Which Word tab is used to create a table of contents?',
        'References',
        'Review',
        'Mailings',
        'View',
      ],
      [
        'Which feature copies the formatting of one text onto another?',
        'Format Painter',
        'Paste Special',
        'Styles',
        'Clipboard',
      ],
      [
        'Which Word feature makes the first letter of a paragraph large?',
        'Drop Cap',
        'WordArt',
        'Text Box',
        'Symbol',
      ],
      [
        'Which Word feature creates decorative stylised text?',
        'WordArt',
        'SmartArt',
        'Chart',
        'Shapes',
      ],
      [
        'What is the area at the top margin of every page called?',
        'Header',
        'Footer',
        'Gutter',
        'Ruler',
      ],
      [
        'What is the blinking vertical line where you type called?',
        'Insertion point',
        'Scroll bar',
        'Status marker',
        'Ribbon',
      ],
      [
        'Which Word view shows how the page will look when printed?',
        'Print Layout',
        'Draft',
        'Outline',
        'Web Layout',
      ],
      [
        'Which key deletes the character to the left of the cursor?',
        'Backspace',
        'Delete',
        'Tab',
        'Esc',
      ],
      [
        'Which key deletes the character to the right of the cursor?',
        'Delete',
        'Backspace',
        'Insert',
        'Home',
      ],
      ['Which key moves the cursor to the start of the line?', 'Home', 'End', 'Page Up', 'Shift'],
      [
        'Which shortcut moves the cursor to the start of the document?',
        'Ctrl + Home',
        'Ctrl + End',
        'Home',
        'Page Up',
      ],
      [
        'Which Word tool suggests words with similar meaning?',
        'Thesaurus',
        'Dictionary',
        'Translate',
        'Research',
      ],
      [
        'Which Word feature counts the words in a document?',
        'Word Count',
        'Spell Check',
        'Thesaurus',
        'Comments',
      ],
      [
        'Which shortcut inserts a page break in Word?',
        'Ctrl + Enter',
        'Alt + Enter',
        'Shift + Enter',
        'Tab',
      ],
      [
        'Which built-in style is normally used for main headings?',
        'Heading 1',
        'Normal',
        'Footer',
        'Caption',
      ],
      [
        'How is the range of cells from A1 to B3 written in Excel?',
        'A1:B3',
        'A1-B3',
        'A1..B3',
        'A1;B3',
      ],
      [
        'What is the area where you type or edit a formula called?',
        'Formula Bar',
        'Name Box',
        'Status Bar',
        'Ribbon',
      ],
      [
        'What does the Name Box in Excel show?',
        'Address of the active cell',
        'List of formulas',
        'Number of sheets',
        'Zoom level',
      ],
      ['What is a collection of worksheets called?', 'Workbook', 'Range', 'Table', 'Template'],
      ['Which Excel function finds the largest value in a range?', 'MAX', 'BIG', 'TOP', 'HIGH'],
      [
        'Which Excel function finds the smallest value in a range?',
        'MIN',
        'LOW',
        'SMALLEST',
        'BOTTOM',
      ],
      ['Which Excel function finds the average of numbers?', 'AVERAGE', 'MEAN', 'AVG', 'MED'],
      ['Which symbol is used to make a cell reference absolute?', '$', '#', '&', '@'],
      [
        'What does #### in an Excel cell usually mean?',
        'The column is too narrow',
        'The formula has an error',
        'Divide by zero',
        'Wrong function name',
      ],
      [
        'Which shortcut enters the same value in all selected cells?',
        'Ctrl + Enter',
        'Alt + Enter',
        'Shift + Enter',
        'Tab',
      ],
      [
        'Which Excel feature fills a series of numbers or dates by dragging?',
        'Fill Handle',
        'Format Painter',
        'AutoFilter',
        'PivotTable',
      ],
      [
        'What is the small square at the bottom-right corner of a selected cell called?',
        'Fill handle',
        'Cell border',
        'Selection box',
        'Anchor',
      ],
      [
        'Which chart is best for comparing categories using vertical bars?',
        'Column chart',
        'Pie chart',
        'Scatter chart',
        'Area chart',
      ],
      [
        'Which chart shows the relationship between two numeric values?',
        'Scatter (XY) chart',
        'Pie chart',
        'Doughnut chart',
        'Column chart',
      ],
      [
        'Which Excel feature arranges data in alphabetical or numeric order?',
        'Sort',
        'Filter',
        'Group',
        'Freeze',
      ],
      [
        'Which option shows long text on several lines inside one cell?',
        'Wrap Text',
        'Merge Cells',
        'Shrink to Fit',
        'Orientation',
      ],
      ['If A1 holds 35, what does =IF(A1>=40,"Pass","Fail") show?', 'Fail', 'Pass', '35', 'Error'],
      ['What is the result of =SUM(2,3,5)?', '10', '8', '235', '30'],
      ['What is the result of =5+3*2?', '11', '16', '13', '10'],
      ['What is the result of =AVERAGE(10,20,30)?', '20', '30', '60', '15'],
      ['What is the result of =MAX(4,9,2)?', '9', '4', '2', '15'],
      ['What is the result of =LEN("Excel")?', '5', '4', '6', '3'],
      ['What is the result of =10/4?', '2.5', '2', '3', '4'],
      ['What is the result of =2^3?', '8', '6', '5', '9'],
      [
        'Which shortcut inserts a new worksheet in Excel?',
        'Shift + F11',
        'Ctrl + F11',
        'Alt + F11',
        'F11',
      ],
      [
        'Where does Excel show a quick Sum and Average of the selected cells?',
        'Status bar',
        'Title bar',
        'Formula bar',
        'Name Box',
      ],
      ['Which PowerPoint tab contains the New Slide button?', 'Home', 'Insert', 'Design', 'View'],
      ['Which PowerPoint tab contains the Themes gallery?', 'Design', 'Home', 'Review', 'Insert'],
      [
        'Which PowerPoint tab is used to add motion to objects on a slide?',
        'Animations',
        'Transitions',
        'Design',
        'Slide Show',
      ],
      ['Which key ends a running slide show?', 'Esc', 'Enter', 'F5', 'Tab'],
      [
        'Which shortcut starts the slide show from the current slide?',
        'Shift + F5',
        'F5',
        'Ctrl + F5',
        'Alt + F5',
      ],
      [
        'What is a slide layout?',
        'An arrangement of placeholders on a slide',
        'A transition effect',
        'A theme colour',
        'A slide show',
      ],
      [
        'What is the default slide shape (aspect ratio) in modern PowerPoint?',
        '16:9',
        '4:3',
        '1:1',
        '3:2',
      ],
      [
        'Which view is used to write speaker notes?',
        'Notes Page',
        'Slide Sorter',
        'Reading View',
        'Outline',
      ],
      [
        'What are the dotted boxes on a new slide for text and pictures called?',
        'Placeholders',
        'Margins',
        'Guides',
        'Handles',
      ],
      [
        'Which feature controls how one slide changes to the next?',
        'Transition',
        'Animation',
        'Master',
        'Layout',
      ],
      [
        'Which feature inserts diagrams such as process, cycle and hierarchy?',
        'SmartArt',
        'WordArt',
        'Shapes',
        'Clip',
      ],
      [
        'Which feature adds a button that jumps to another slide?',
        'Action Button',
        'Text Box',
        'Placeholder',
        'Border',
      ],
      ['Which file extension opens directly as a slide show?', '.ppsx', '.pptx', '.potx', '.docx'],
      [
        'Which file extension is used for a PowerPoint template?',
        '.potx',
        '.pptx',
        '.ppsx',
        '.xlsx',
      ],
      [
        'Which command makes a copy of the selected slide right below it?',
        'Duplicate Slide',
        'Hide Slide',
        'Reset Slide',
        'New Section',
      ],
      [
        'Which feature skips a slide during the slide show without deleting it?',
        'Hide Slide',
        'Remove Slide',
        'Lock Slide',
        'Fade Slide',
      ],
      [
        'Which shortcut adds a new slide in PowerPoint?',
        'Ctrl + M',
        'Ctrl + N',
        'Ctrl + D',
        'Ctrl + K',
      ],
      [
        'Which feature records how long you spend on each slide while practising?',
        'Rehearse Timings',
        'Hide Slide',
        'Slide Master',
        'Animation Pane',
      ],
      [
        'Which pane lists all the animations applied on a slide?',
        'Animation Pane',
        'Notes Pane',
        'Outline Pane',
        'Comment Pane',
      ],
      [
        'Which group in the Insert tab is used to add video and audio?',
        'Media',
        'Text',
        'Links',
        'Symbols',
      ],
      ['What is a PowerPoint presentation made up of?', 'Slides', 'Sheets', 'Pages', 'Cells'],
      [
        'Which PowerPoint view is best for reordering many slides at once?',
        'Slide Sorter',
        'Normal',
        'Reading View',
        'Outline',
      ],
      [
        'Which shortcut makes selected text bold in PowerPoint?',
        'Ctrl + B',
        'Ctrl + I',
        'Ctrl + U',
        'Ctrl + D',
      ],
      [
        'Which shortcut redoes an action that was undone?',
        'Ctrl + Y',
        'Ctrl + Z',
        'Ctrl + R',
        'Ctrl + U',
      ],
      [
        'Which shortcut opens an existing file in MS Office?',
        'Ctrl + O',
        'Ctrl + N',
        'Ctrl + S',
        'Ctrl + P',
      ],
    ],
    python: [
      ['Which function returns the type of an object?', 'type()', 'typeof()', 'kind()', 'class()'],
      ['Which keyword creates a class in Python?', 'class', 'object', 'def', 'struct'],
      [
        'Which method is called automatically when an object is created?',
        '__init__',
        '__main__',
        '__create__',
        '__start__',
      ],
      [
        'What does self refer to inside a class?',
        'The current object',
        'The class name',
        'The module',
        'The parent class',
      ],
      [
        'Which syntax makes class B inherit from class A?',
        'class B(A):',
        'class B extends A:',
        'class B : A:',
        'class B inherits A:',
      ],
      [
        'Which statements are used to handle errors?',
        'try...except',
        'try...catch',
        'catch...throw',
        'handle...error',
      ],
      ['Which keyword raises an exception?', 'raise', 'throw', 'error', 'except'],
      [
        'Which block always runs, whether or not an error occurs?',
        'finally',
        'always',
        'ensure',
        'done',
      ],
      ['Which function opens a file?', 'open()', 'file()', 'read()', 'load()'],
      ['Which file mode opens a file for writing and overwrites it?', '"w"', '"r"', '"a"', '"rb"'],
      ['Which file mode adds data to the end of a file?', '"a"', '"w"', '"r"', '"rw"'],
      [
        'Which statement closes a file automatically after use?',
        'with open(...) as f:',
        'open file with f:',
        'using open(...) as f:',
        'file open as f:',
      ],
      [
        'Which method reads the whole content of a file?',
        'read()',
        'getall()',
        'readfile()',
        'load()',
      ],
      [
        'Which method reads one line from a file?',
        'readline()',
        'readone()',
        'getline()',
        'line()',
      ],
      ['What is the output of len([1, 2, 3, 4])?', '4', '3', '5', '10'],
      ['What is the output of 10 // 3?', '3', '3.33', '4', '1'],
      ['What is the output of 7 % 2?', '1', '3', '0', '3.5'],
      ['What is the output of print(5 > 3)?', 'True', 'False', '5', 'Error'],
      ['What is the output of "abc".upper()?', 'ABC', 'abc', 'Abc', 'aBC'],
      ['What is the output of "hello"[1]?', 'e', 'h', 'l', 'o'],
      ['What is the output of "hello"[-1]?', 'o', 'h', 'e', 'l'],
      ['What is the output of "Python"[0:2]?', 'Py', 'Pyt', 'yt', 'Pyth'],
      ['What is the output of [1, 2, 3][::-1]?', '[3, 2, 1]', '[1, 2, 3]', '[2, 3]', '[3, 1]'],
      ['What is the output of bool(0)?', 'False', 'True', 'None', '0'],
      ['How do you create an empty dictionary?', '{}', '[]', '()', '<>'],
      ['How do you create an empty set?', 'set()', '{}', '[]', 'set{}'],
      ['How do you write a tuple with one item?', '(5,)', '(5)', '[5]', '{5}'],
      [
        'Which dictionary method returns all the keys?',
        'keys()',
        'getkeys()',
        'allkeys()',
        'key()',
      ],
      [
        'Which dictionary method returns all the values?',
        'values()',
        'vals()',
        'getvalues()',
        'allvalues()',
      ],
      [
        'Which list method removes the last item and returns it?',
        'pop()',
        'remove()',
        'delete()',
        'cut()',
      ],
      [
        'Which list method removes the first matching value?',
        'remove()',
        'pop()',
        'del()',
        'discard()',
      ],
      ['Which list method sorts the list in place?', 'sort()', 'sorted()', 'order()', 'arrange()'],
      ['Which function returns a new sorted list?', 'sorted()', 'sort()', 'order()', 'arrange()'],
      [
        'Which list method adds all items of another list?',
        'extend()',
        'append()',
        'add()',
        'join()',
      ],
      [
        'Which list method adds an item at a given position?',
        'insert()',
        'add()',
        'put()',
        'place()',
      ],
      [
        'Which string method splits a string into a list?',
        'split()',
        'divide()',
        'break()',
        'cut()',
      ],
      [
        'Which method joins a list of strings using a separator?',
        'join()',
        'merge()',
        'concat()',
        'combine()',
      ],
      [
        'Which string method removes spaces from both ends?',
        'strip()',
        'trim()',
        'clean()',
        'cut()',
      ],
      [
        'Which string method replaces text with other text?',
        'replace()',
        'swap()',
        'sub()',
        'change()',
      ],
      [
        'Which string method checks how a string begins?',
        'startswith()',
        'begins()',
        'starts()',
        'first()',
      ],
      [
        'Which string method makes only the first letter capital?',
        'capitalize()',
        'upper()',
        'first()',
        'caps()',
      ],
      [
        'Which is the correct way to put a variable inside a string?',
        'f"Hello {name}"',
        '"Hello ${name}"',
        '"Hello %name"',
        '"Hello <name>"',
      ],
      [
        'Which function returns the largest item of a list?',
        'max()',
        'maximum()',
        'top()',
        'big()',
      ],
      ['Which function adds all numbers in a list?', 'sum()', 'total()', 'add()', 'plus()'],
      ['Which function rounds a number?', 'round()', 'rnd()', 'roundoff()', 'fix()'],
      ['Which module provides mathematical functions?', 'math', 'calc', 'maths', 'numeric'],
      [
        'Which function returns the square root?',
        'math.sqrt()',
        'math.root()',
        'math.square()',
        'math.sq()',
      ],
      ['Which module is used to generate random numbers?', 'random', 'rand', 'randomize', 'rnd'],
      [
        'Which function gives a random integer between a and b?',
        'random.randint(a, b)',
        'random.random(a, b)',
        'random.rand(a, b)',
        'random.int(a, b)',
      ],
      ['Which keyword creates a small anonymous function?', 'lambda', 'anon', 'func', 'def'],
      [
        'Which statement skips the rest of the current loop iteration?',
        'continue',
        'skip',
        'next',
        'jump',
      ],
      [
        'Which statement does nothing and is used as a placeholder?',
        'pass',
        'skip',
        'none',
        'null',
      ],
      ['Which statement exits a loop immediately?', 'break', 'stop', 'exit', 'end'],
      [
        'What does list(range(1, 4)) give?',
        '[1, 2, 3]',
        '[1, 2, 3, 4]',
        '[0, 1, 2, 3]',
        '[2, 3, 4]',
      ],
      [
        'Which is a list comprehension that squares 0 to 4?',
        '[x*x for x in range(5)]',
        'list(x*x in range(5))',
        '[x*x while x in range(5)]',
        '{x*x for each range(5)}',
      ],
      [
        'What is None in Python?',
        'A special value meaning no value',
        'The number zero',
        'An empty string',
        'The value False',
      ],
      [
        'Which operator checks whether a value is present in a list?',
        'in',
        'has',
        'contains',
        'inside',
      ],
      [
        'Which operator checks whether two names refer to the same object?',
        'is',
        '===',
        'same',
        '==',
      ],
      [
        'Which keyword lets a function change a global variable?',
        'global',
        'public',
        'extern',
        'shared',
      ],
      [
        'Which function returns the character code of a character?',
        'ord()',
        'asc()',
        'code()',
        'ascii_val()',
      ],
      [
        'Which function returns the character for a code number?',
        'chr()',
        'char()',
        'ascii()',
        'str()',
      ],
      ['Which function converts a value to a string?', 'str()', 'string()', 'text()', 'toString()'],
      ['Which function converts a value into a list?', 'list()', 'toList()', 'array()', 'tolist()'],
      [
        'Which function checks whether an object is of a given type?',
        'isinstance()',
        'typeof()',
        'checktype()',
        'istype()',
      ],
      ['Which tool is used to install Python packages?', 'pip', 'npm', 'gem', 'make'],
      [
        'Which library is popular for data analysis with DataFrames?',
        'pandas',
        'flask',
        'pygame',
        'tkinter',
      ],
      ['Which library is used for fast numerical arrays?', 'NumPy', 'Flask', 'Django', 'Tkinter'],
      ['Which of these is a Python web framework?', 'Django', 'NumPy', 'Matplotlib', 'Pillow'],
      [
        'Which library is used to plot graphs and charts?',
        'Matplotlib',
        'Flask',
        'Requests',
        'Pygame',
      ],
      [
        'Which standard module is used to build desktop GUIs?',
        'tkinter',
        'django',
        'flask',
        'pandas',
      ],
      [
        'Which command creates a virtual environment named env?',
        'python -m venv env',
        'python -m virtual env',
        'python new env',
        'pip venv env',
      ],
      ['What is the data type name for True and False?', 'bool', 'boolean', 'binary', 'logic'],
      ['Which data type is used for complex numbers?', 'complex', 'imag', 'cmplx', 'real'],
      ['What is the output of 3 * "ab"?', 'ababab', 'ab3', '3ab', 'Error'],
      ['What is the output of print("A", "B")?', 'A B', 'AB', 'A,B', '"A" "B"'],
      ['Which print() argument changes the ending character?', 'end', 'stop', 'finish', 'last'],
      ['Which print() argument sets the separator between items?', 'sep', 'split', 'join', 'gap'],
      [
        'Which statement imports only the sqrt function from math?',
        'from math import sqrt',
        'import sqrt from math',
        'include math.sqrt',
        'using math.sqrt',
      ],
      [
        'Which is the correct way to define a function with a default argument?',
        'def greet(name="Guest"):',
        'def greet(name -> "Guest"):',
        'function greet(name="Guest")',
        'def greet(name:="Guest")',
      ],
      ['What type of value does input() always return?', 'str', 'int', 'float', 'bool'],
    ],
    c: [
      [
        'Which header file is needed for strlen() and strcpy()?',
        'string.h',
        'stdio.h',
        'math.h',
        'ctype.h',
      ],
      [
        'Which header file is needed for sqrt() and pow()?',
        'math.h',
        'stdio.h',
        'string.h',
        'stdlib.h',
      ],
      [
        'Which header file is needed for malloc() and free()?',
        'stdlib.h',
        'stdio.h',
        'string.h',
        'math.h',
      ],
      [
        'Which header file is needed for toupper() and isalpha()?',
        'ctype.h',
        'string.h',
        'stdio.h',
        'math.h',
      ],
      [
        'Which function copies one string into another?',
        'strcpy()',
        'strcopy()',
        'stringcpy()',
        'copystr()',
      ],
      ['Which function joins two strings?', 'strcat()', 'strjoin()', 'concat()', 'append()'],
      ['Which function compares two strings?', 'strcmp()', 'strcomp()', 'compare()', 'equals()'],
      [
        'On most modern compilers, what is the size of an int?',
        '4 bytes',
        '2 bytes',
        '8 bytes',
        '1 byte',
      ],
      ['What is the size of a char in C?', '1 byte', '2 bytes', '4 bytes', '8 bytes'],
      [
        'Which operator gives the size of a data type or variable?',
        'sizeof',
        'sizeofvar',
        'size',
        'length',
      ],
      ['Which of these is a keyword in C?', 'static', 'string', 'boolean', 'real'],
      ['What is the result of 5 / 2 when both are integers?', '2', '2.5', '3', '2.0'],
      ['What is the result of 5 % 2?', '1', '2', '0', '2.5'],
      ['Which operator is the conditional (ternary) operator?', '?:', '::', '=>', '->'],
      ['Which operator accesses a structure member through a pointer?', '->', '.', '::', '&'],
      ['Which operator accesses a structure member through a variable?', '.', '->', '::', '*'],
      ['Which keyword defines a structure?', 'struct', 'structure', 'record', 'class'],
      [
        'Which keyword gives a new name to an existing data type?',
        'typedef',
        'define',
        'alias',
        'typename',
      ],
      ['Which keyword defines a union?', 'union', 'unite', 'merge', 'combine'],
      ['Which keyword defines an enumeration?', 'enum', 'enumerate', 'list', 'set'],
      [
        'Which preprocessor directive includes a header file?',
        '#include',
        '#insert',
        '#using',
        '#add',
      ],
      [
        'Which preprocessor directive defines a macro constant?',
        '#define',
        '#const',
        '#macro',
        '#let',
      ],
      [
        'Which line declares an array of 5 integers?',
        'int a[5];',
        'int a(5);',
        'array int a[5];',
        'int[5] a;',
      ],
      [
        'Which line declares and initialises an array?',
        'int a[3] = {1, 2, 3};',
        'int a[3] = (1, 2, 3);',
        'int a = {1, 2, 3};',
        'int a[3] = [1, 2, 3];',
      ],
      [
        'Which line declares a pointer to an integer?',
        'int *p;',
        'int &p;',
        'ptr int p;',
        'int p*;',
      ],
      [
        'What does a NULL pointer mean?',
        'It points to nothing',
        'It points to zero value only',
        'It points to an empty string',
        'It points to the last variable',
      ],
      [
        'Which function releases dynamically allocated memory?',
        'free()',
        'delete()',
        'release()',
        'remove()',
      ],
      [
        'Which function allocates memory and sets it to zero?',
        'calloc()',
        'malloc()',
        'realloc()',
        'alloc()',
      ],
      [
        'Which function changes the size of an allocated memory block?',
        'realloc()',
        'resize()',
        'malloc()',
        'extend()',
      ],
      [
        'Which function reads a line of text including spaces?',
        'fgets()',
        'getint()',
        'readline()',
        'scanline()',
      ],
      [
        'Which function writes a single character on the screen?',
        'putchar()',
        'writechar()',
        'printchar()',
        'outchar()',
      ],
      [
        'Which function reads a single character from the keyboard?',
        'getchar()',
        'readchar()',
        'inchar()',
        'takechar()',
      ],
      ['Which function opens a file in C?', 'fopen()', 'fileopen()', 'openfile()', 'fstart()'],
      ['Which function closes a file in C?', 'fclose()', 'closefile()', 'fstop()', 'fileend()'],
      [
        'Which function writes formatted data to a file?',
        'fprintf()',
        'fout()',
        'fputf()',
        'filewrite()',
      ],
      [
        'Which function reads formatted data from a file?',
        'fscanf()',
        'fin()',
        'fgetf()',
        'fileread()',
      ],
      ['Which constant marks the end of a file?', 'EOF', 'END', 'STOP', 'FINISH'],
      ['Which file mode opens a file for reading?', '"r"', '"w"', '"a"', '"x"'],
      ['Which file mode opens a file for appending?', '"a"', '"r"', '"w"', '"p"'],
      ['Which function ends the program immediately?', 'exit()', 'stop()', 'end()', 'halt()'],
      ['Which keyword jumps to a labelled statement?', 'goto', 'jump', 'skip', 'go'],
      [
        'What is recursion?',
        'A function calling itself',
        'A loop that never ends',
        'A function defined inside another',
        'Calling the main function',
      ],
      ['What is the standard return type of main()?', 'int', 'void', 'float', 'char'],
      [
        'What does return 0; at the end of main() indicate?',
        'Successful execution',
        'An error occurred',
        'An infinite loop',
        'A memory leak',
      ],
      ['Which escape sequence prints a new line?', '\\n', '\\t', '\\r', '\\b'],
      ['Which escape sequence prints a tab space?', '\\t', '\\n', '\\r', '\\s'],
      [
        "Which storage class keeps a local variable's value between function calls?",
        'static',
        'auto',
        'register',
        'extern',
      ],
      [
        'Which storage class asks the compiler to keep a variable in a CPU register?',
        'register',
        'auto',
        'static',
        'extern',
      ],
      [
        'Which storage class refers to a global variable defined elsewhere?',
        'extern',
        'static',
        'auto',
        'global',
      ],
      [
        'What is the default storage class of a local variable?',
        'auto',
        'static',
        'extern',
        'register',
      ],
      [
        'Which loop may execute zero times if the condition is false at the start?',
        'while',
        'do-while',
        'goto',
        'switch',
      ],
      ['What is the output of printf("%d", 3 + 4 * 2);?', '11', '14', '10', '9'],
      ['What does (10 > 5 && 3 > 4) evaluate to in C?', '0', '1', '10', 'Error'],
      ['On most compilers, what is sizeof(float)?', '4 bytes', '2 bytes', '8 bytes', '1 byte'],
      ['Which operator is the bitwise AND?', '&', '&&', '|', '^'],
      ['Which operator is the bitwise OR?', '|', '||', '&', '~'],
      ['Which operator is the bitwise XOR?', '^', '~', '&', '|'],
      ['Which operator shifts bits to the left?', '<<', '>>', '<', '->'],
      ['Which operator is the bitwise NOT?', '~', '!', '^', '#'],
      ['What is the result of 5 & 3?', '1', '7', '6', '2'],
      ['What is the result of 5 | 3?', '7', '1', '6', '2'],
      ['What is the result of 5 ^ 3?', '6', '7', '1', '2'],
      ['What is the result of 1 << 3?', '8', '3', '4', '16'],
      [
        'What is a pointer?',
        'A variable that stores a memory address',
        'A variable that stores only text',
        'A loop counter',
        'A function name',
      ],
      [
        'What does an array name give in most expressions?',
        'The address of the first element',
        'The value of the first element',
        'The size of the array',
        'The last element',
      ],
      [
        'What does p++ do when p is an int pointer?',
        'Moves to the next int',
        'Adds 1 to the value',
        'Adds exactly 1 byte',
        'Frees the memory',
      ],
      [
        'Which line declares a pointer to a function taking an int and returning an int?',
        'int (*fp)(int);',
        'int *fp(int);',
        'int fp*(int);',
        'fp int(*)(int);',
      ],
      [
        'Which function returns the absolute value of an integer?',
        'abs()',
        'absolute()',
        'modulus()',
        'positive()',
      ],
      [
        'Which function converts a string to an integer?',
        'atoi()',
        'toint()',
        'strtoint()',
        'parseInt()',
      ],
      [
        'Which function calculates a number raised to a power?',
        'pow()',
        'power()',
        'raise()',
        'sqr()',
      ],
      [
        'Which function returns the largest integer not greater than x?',
        'floor()',
        'ceil()',
        'round()',
        'fix()',
      ],
      [
        'Which stage of compilation replaces macros and includes header files?',
        'Preprocessor',
        'Linker',
        'Debugger',
        'Assembler',
      ],
      [
        'Which stage joins object files into one executable file?',
        'Linker',
        'Compiler',
        'Preprocessor',
        'Editor',
      ],
      [
        'What kind of error is a missing semicolon?',
        'Syntax error',
        'Runtime error',
        'Logical error',
        'Linker error',
      ],
      [
        'What kind of error makes a program run but give a wrong answer?',
        'Logical error',
        'Syntax error',
        'Compile error',
        'Linker error',
      ],
      ['Which file extension is normally used for C header files?', '.h', '.c', '.hdr', '.inc'],
      [
        'Which label in a switch runs when no case matches?',
        'default',
        'else',
        'otherwise',
        'none',
      ],
      [
        'Which loop is best when the number of repetitions is known?',
        'for',
        'while',
        'do-while',
        'goto',
      ],
      ['What does printf("%.2f", 3.14159); print?', '3.14', '3.1', '3.142', '3.15'],
      ['What does int x = 5; printf("%d", x++); print?', '5', '6', '4', '7'],
    ],
    cpp: [
      [
        'Which syntax makes class B inherit publicly from class A?',
        'class B : public A',
        'class B extends A',
        'class B inherits A',
        'class B -> A',
      ],
      [
        'Which keyword allows runtime polymorphism through a base class pointer?',
        'virtual',
        'static',
        'friend',
        'inline',
      ],
      [
        'Which is a pure virtual function declaration?',
        'virtual void f() = 0;',
        'void f() = null;',
        'virtual void f() {} = 0;',
        'abstract void f();',
      ],
      [
        'A class that has a pure virtual function is called?',
        'Abstract class',
        'Static class',
        'Final class',
        'Friend class',
      ],
      [
        'Which keyword lets a non-member function access private members?',
        'friend',
        'public',
        'extern',
        'static',
      ],
      [
        'Which keyword makes a variable value unchangeable?',
        'const',
        'fixed',
        'readonly',
        'constant',
      ],
      [
        'What is the this pointer?',
        'A pointer to the current object',
        'A pointer to the base class',
        'A pointer to main',
        'A null pointer',
      ],
      ['Which operator accesses a member through a pointer to an object?', '->', '.', '::', '&'],
      [
        'Which special function is called when an object is created from another object?',
        'Copy constructor',
        'Destructor',
        'Friend function',
        'Virtual function',
      ],
      [
        'Which constructor has no parameters?',
        'Default constructor',
        'Copy constructor',
        'Parameterised constructor',
        'Static constructor',
      ],
      [
        'Which constructor accepts arguments to set initial values?',
        'Parameterised constructor',
        'Default constructor',
        'Destructor',
        'Static constructor',
      ],
      [
        'What is the return type of a constructor?',
        'It has no return type',
        'void',
        'int',
        'The class name',
      ],
      [
        'Which keyword declares a member shared by all objects of a class?',
        'static',
        'shared',
        'global',
        'common',
      ],
      [
        'Which header file is needed for the string class?',
        '<string>',
        '<strings>',
        '<text>',
        '<str>',
      ],
      ['Which header file is needed for vector?', '<vector>', '<vect>', '<dynamic>', '<container>'],
      [
        'Which header file is needed for sqrt() and pow()?',
        '<cmath>',
        '<math>',
        '<maths>',
        '<calc>',
      ],
      ['Which stream object is used to display error messages?', 'cerr', 'cin', 'cprint', 'cfail'],
      [
        'Which manipulator moves to a new line and flushes the output?',
        'endl',
        'newline',
        'nl',
        'lf',
      ],
      [
        'Which call reads a full line with spaces into a string s?',
        'getline(cin, s)',
        'cin >> s',
        'cin.line(s)',
        'readline(s)',
      ],
      [
        'Which line lets you use names from the standard library without std::?',
        'using namespace std;',
        'include namespace std;',
        'import namespace std;',
        'use std;',
      ],
      ['What is std in C++?', 'The standard namespace', 'A class', 'A header file', 'A function'],
      [
        'Which keyword is used to overload an operator?',
        'operator',
        'overload',
        'override',
        'define',
      ],
      ['Which operator cannot be overloaded?', '::', '+', '[]', '<<'],
      [
        'What is function overriding?',
        'Redefining a base class function in a derived class',
        'Same function name with different parameters',
        'Hiding a variable',
        'Deleting a function',
      ],
      [
        'Which C++11 keyword marks a function as overriding a virtual function?',
        'override',
        'overload',
        'replace',
        'redefine',
      ],
      [
        'What are templates used for?',
        'Writing generic code for many data types',
        'Creating loops',
        'Defining macros',
        'Allocating memory',
      ],
      [
        'Which keyword starts a function or class template?',
        'template',
        'generic',
        'tmpl',
        'typedef',
      ],
      [
        'Which STL container stores unique elements in sorted order?',
        'set',
        'vector',
        'list',
        'queue',
      ],
      ['Which STL container stores key-value pairs sorted by key?', 'map', 'set', 'stack', 'array'],
      [
        'Which STL container works on the Last In First Out principle?',
        'stack',
        'queue',
        'vector',
        'map',
      ],
      [
        'Which STL container works on the First In First Out principle?',
        'queue',
        'stack',
        'set',
        'map',
      ],
      [
        'Which vector function returns the number of elements?',
        'size()',
        'count()',
        'length()',
        'total()',
      ],
      [
        'Which vector function adds an element at the end?',
        'push_back()',
        'add()',
        'append()',
        'insert_end()',
      ],
      [
        'Which vector function removes the last element?',
        'pop_back()',
        'remove_last()',
        'delete()',
        'pop()',
      ],
      [
        'Which function returns an iterator to the first element of a container?',
        'begin()',
        'start()',
        'first()',
        'head()',
      ],
      [
        'Which algorithm function sorts a range of elements?',
        'sort()',
        'arrange()',
        'order()',
        'sorted()',
      ],
      ['Which header file contains sort()?', '<algorithm>', '<sort>', '<vector>', '<iostream>'],
      [
        'What does STL stand for?',
        'Standard Template Library',
        'Standard Type Library',
        'Simple Template Language',
        'System Template Library',
      ],
      [
        'Which keyword lets the compiler deduce the type of a variable?',
        'auto',
        'var',
        'let',
        'dyn',
      ],
      [
        'Which is a range-based for loop?',
        'for (int x : v)',
        'for x in v',
        'foreach (x in v)',
        'for (x of v)',
      ],
      [
        'Which smart pointer has exclusive ownership of an object?',
        'unique_ptr',
        'shared_ptr',
        'weak_ptr',
        'raw_ptr',
      ],
      ['Which header file contains smart pointers?', '<memory>', '<pointer>', '<smart>', '<ptr>'],
      ['Which is a C++ style cast?', 'static_cast', 'cast_static', 'convert_to', 'as_type'],
      ['Which keyword is used to signal an exception?', 'throw', 'raise', 'error', 'signal'],
      ['Which block catches an exception?', 'catch', 'except', 'handle', 'rescue'],
      [
        'Which statement catches every type of exception?',
        'catch(...)',
        'catch(all)',
        'catch(*)',
        'catch{}',
      ],
      [
        'What is a reference variable?',
        'An alias for another variable',
        'A copy of a variable',
        'A pointer to a function',
        'A constant value',
      ],
      ['Which symbol declares a reference?', '&', '*', '@', '#'],
      [
        'Which method lets a function change the original variable without using pointers?',
        'Pass by reference',
        'Pass by value',
        'Pass by copy',
        'Pass by constant',
      ],
      [
        'What is the default access specifier inside a class?',
        'private',
        'public',
        'protected',
        'internal',
      ],
      [
        'What is the default access specifier inside a struct?',
        'public',
        'private',
        'protected',
        'hidden',
      ],
      [
        'What is the main difference between struct and class?',
        'Default access: struct is public, class is private',
        'Structs cannot have functions',
        'Classes cannot have constructors',
        'Structs cannot be inherited',
      ],
      [
        'Which inheritance has a class derived from two base classes?',
        'Multiple inheritance',
        'Single inheritance',
        'Multilevel inheritance',
        'Hierarchical inheritance',
      ],
      [
        'Which inheritance has a class derived from another derived class?',
        'Multilevel inheritance',
        'Single inheritance',
        'Multiple inheritance',
        'Hybrid inheritance',
      ],
      [
        'Which inheritance has many classes derived from one base class?',
        'Hierarchical inheritance',
        'Single inheritance',
        'Multilevel inheritance',
        'Multiple inheritance',
      ],
      [
        'Which OOP concept hides internal details and shows only the essentials?',
        'Abstraction',
        'Inheritance',
        'Polymorphism',
        'Recursion',
      ],
      [
        'Which is an example of compile-time polymorphism?',
        'Function overloading',
        'Virtual function',
        'Function overriding',
        'Dynamic cast',
      ],
      [
        'Runtime polymorphism is achieved using?',
        'Virtual functions',
        'Function overloading',
        'Templates',
        'Macros',
      ],
      ['Which operator gives the size of a type in bytes?', 'sizeof', 'sizeOf', 'bytes', 'length'],
      ['Which data type holds true or false in C++?', 'bool', 'boolean', 'bit', 'logical'],
      ['What is the result of 7 / 2 when both are integers?', '3', '3.5', '4', '2'],
      [
        'Which C++11 keyword defines a value computed at compile time?',
        'constexpr',
        'constant',
        'const_expr',
        'final',
      ],
      [
        'Which loop always executes its body at least once?',
        'do...while',
        'while',
        'for',
        'range-based for',
      ],
      [
        'Which header file is needed for file streams?',
        '<fstream>',
        '<file>',
        '<iostream>',
        '<stdio>',
      ],
      ['Which class is used to write data to a file?', 'ofstream', 'ifstream', 'cout', 'fileout'],
      ['Which class is used to read data from a file?', 'ifstream', 'ofstream', 'cin', 'fileread'],
      [
        'Which function checks whether a file stream opened successfully?',
        'is_open()',
        'isopen()',
        'opened()',
        'check()',
      ],
      ['Which function closes a file stream?', 'close()', 'end()', 'stop()', 'finish()'],
      [
        'Which function returns the number of characters in a std::string?',
        'length()',
        'len()',
        'count()',
        'strlen()',
      ],
      [
        'Which std::string function adds text to the end of a string?',
        'append()',
        'add()',
        'concat()',
        'join()',
      ],
      [
        'Which std::string function searches for a substring?',
        'find()',
        'search()',
        'locate()',
        'indexOf()',
      ],
      ['Which operator joins two std::string objects?', '+', '&', '.', '++'],
      [
        'Which function converts a string to an integer in modern C++?',
        'stoi()',
        'toint()',
        'atoint()',
        'strint()',
      ],
      [
        'Which function converts a number to a string in modern C++?',
        'to_string()',
        'tostr()',
        'str()',
        'string()',
      ],
      [
        'Which C++11 keyword prevents a class from being inherited?',
        'final',
        'sealed',
        'static',
        'const',
      ],
      [
        'What is a namespace?',
        'A named scope that avoids name conflicts',
        'A header file',
        'A class type',
        'A loop',
      ],
      [
        'Which statement frees an array created with new[]?',
        'delete[] arr;',
        'delete arr;',
        'free(arr);',
        'remove[] arr;',
      ],
      [
        'What is a dangling pointer?',
        'A pointer to memory that was already freed',
        'A pointer set to NULL',
        'A pointer to main',
        'A constant pointer',
      ],
      [
        'What is a memory leak?',
        'Allocated memory that is never freed',
        'Freeing memory twice',
        'A pointer set to NULL',
        'A stack overflow',
      ],
      [
        'Which keyword suggests that a function be expanded at the call point?',
        'inline',
        'fast',
        'quick',
        'macro',
      ],
    ],
  };
  Object.keys(add).forEach(function (k) {
    QUIZ[k].q = QUIZ[k].q.concat(add[k]);
  });

  // BLUE / INDIGO / VIOLET / PINK THEME for every subject (edit colours here)
  var BLUE = {
    html: ['#0047b3', '#2193f6'],
    css: ['#4338ca', '#818cf8'],
    js_basic: ['#7c3aed', '#a78bfa'],
    js_datatype: ['#7e22ce', '#c084fc'],
    js_operators: ['#a21caf', '#e879f9'],
    js_if: ['#5b21b6', '#8b5cf6'],
    js_function: ['#db2777', '#f9a8d4'],
    excel: ['#0284c7', '#38bdf8'],
    dca: ['#c026d3', '#e879f9'],
    python: ['#1e3a8a', '#3b82f6'],
    c: ['#be185d', '#f472b6'],
    cpp: ['#ea580c', '#fb923c'],
  };
  Object.keys(BLUE).forEach(function (k) {
    QUIZ[k].color = BLUE[k][0];
    QUIZ[k].color2 = BLUE[k][1];
    QUIZ[k].ink = '#ffffff';
  });
  // FULL STACK subjects: no question-count choice. A Continue message is shown, then the full test opens directly.
  ['html', 'css', 'js_basic', 'js_if'].forEach(function (k) {
    QUIZ[k].direct = true;
  });
})();

/* ===== questions4.js ===== */
// JAVA SUBJECT (100 questions). Same format: [question, CORRECT answer, wrong 1, wrong 2, wrong 3]
Object.assign(QUIZ, {
  java: {
    name: 'Java',
    desc: 'Core Java and object-oriented programming',
    color: '#b91c1c',
    color2: '#f87171',
    ink: '#ffffff',
    tag: 'JAVA',
    q: [
      [
        'Who developed the Java language?',
        'James Gosling',
        'Dennis Ritchie',
        'Bjarne Stroustrup',
        'Guido van Rossum',
      ],
      ['Which company originally developed Java?', 'Sun Microsystems', 'Microsoft', 'IBM', 'Apple'],
      ['What is the file extension of a Java source file?', '.java', '.class', '.jar', '.js'],
      ['What is the file extension of a compiled Java file?', '.class', '.java', '.exe', '.obj'],
      [
        'What does JVM stand for?',
        'Java Virtual Machine',
        'Java Variable Method',
        'Joint Virtual Memory',
        'Java Visual Module',
      ],
      [
        'What does JDK stand for?',
        'Java Development Kit',
        'Java Debug Kernel',
        'Java Data Kit',
        'Java Deployment Key',
      ],
      [
        'What does the JRE provide?',
        'The environment needed to run Java programs',
        'The compiler for Java',
        'A text editor for Java',
        'A database for Java',
      ],
      ['Which tool compiles Java source code into bytecode?', 'javac', 'java', 'javadoc', 'jar'],
      ['Which command runs a compiled Java program?', 'java', 'javac', 'run', 'exec'],
      [
        'What makes Java platform independent?',
        'Bytecode run by the JVM',
        'Direct machine code',
        'Use of pointers',
        'Header files',
      ],
      [
        'Which method is the entry point of a Java program?',
        'public static void main(String[] args)',
        'public void start()',
        'static int main()',
        'void run(String[] a)',
      ],
      [
        'Which statement prints text followed by a new line?',
        'System.out.println()',
        'System.out.print()',
        'System.print.line()',
        'Console.writeLine()',
      ],
      [
        'Which package is imported automatically in every Java program?',
        'java.lang',
        'java.util',
        'java.io',
        'java.awt',
      ],
      [
        'Which keyword is used to bring in a package or class?',
        'import',
        'include',
        'using',
        'require',
      ],
      [
        'How do you write a single-line comment in Java?',
        '// comment',
        '# comment',
        '<!-- comment -->',
        '-- comment',
      ],
      [
        'How do you write a multi-line comment in Java?',
        '/* comment */',
        '// comment //',
        '<!-- comment -->',
        '** comment **',
      ],
      ['Which data type stores a 32-bit whole number?', 'int', 'long', 'short', 'byte'],
      ['Which data type stores true or false?', 'boolean', 'bool', 'bit', 'binary'],
      ['Which data type stores a single character?', 'char', 'String', 'character', 'text'],
      ['What is the default value of an int instance variable?', '0', 'null', '1', 'undefined'],
      ['Which of these is not a primitive data type?', 'String', 'int', 'char', 'double'],
      [
        'Which keyword declares a constant whose value cannot change?',
        'final',
        'const',
        'static',
        'fixed',
      ],
      [
        'Which data type stores a decimal number with double precision?',
        'double',
        'float',
        'long',
        'decimal',
      ],
      ['What is the result of 10 / 3 when both are int?', '3', '3.33', '4', '3.0'],
      ['What is the result of 10 % 3?', '1', '3', '0', '3.33'],
      ['Which operator checks whether two values are equal?', '==', '=', '===', '=>'],
      ['Which operator is the logical AND?', '&&', '||', '!', 'and'],
      [
        'Which loop checks its condition after running the body once?',
        'do-while',
        'while',
        'for',
        'for-each',
      ],
      ['Which statement exits a loop immediately?', 'break', 'continue', 'stop', 'skip'],
      [
        'Which statement skips the current iteration of a loop?',
        'continue',
        'skip',
        'next',
        'pass',
      ],
      ['Which statement chooses one of many cases?', 'switch', 'select', 'choose', 'case-of'],
      [
        'What is the ternary operator format?',
        'condition ? a : b',
        'condition : a ? b',
        'if condition a else b',
        'condition -> a, b',
      ],
      ['Which keyword sends a value back from a method?', 'return', 'give', 'send', 'output'],
      [
        'How do you declare an int array of size 5?',
        'int[] a = new int[5];',
        'int a = new int(5);',
        'int a[5];',
        'array int a = 5;',
      ],
      ['What is the index of the first element of an array?', '0', '1', '-1', '2'],
      ['Which property gives the length of an array?', 'length', 'size()', 'length()', 'count'],
      [
        'Which exception is thrown for an invalid array index?',
        'ArrayIndexOutOfBoundsException',
        'NullPointerException',
        'ArithmeticException',
        'NumberFormatException',
      ],
      [
        'Which class is commonly used to read keyboard input?',
        'Scanner',
        'Keyboard',
        'Input',
        'Typer',
      ],
      [
        'Which loop is used to go through every item of an array or collection?',
        'for-each',
        'do-until',
        'repeat',
        'loop-all',
      ],
      [
        'Strings in Java are:',
        'Immutable objects',
        'Mutable objects',
        'Primitive types',
        'Character arrays only',
      ],
      ['Which method gives the length of a string?', 'length()', 'size()', 'length', 'count()'],
      [
        'Which method compares the content of two strings?',
        'equals()',
        '==',
        'compareObject()',
        'same()',
      ],
      [
        'Which class creates a modifiable string?',
        'StringBuilder',
        'String',
        'StringConstant',
        'CharString',
      ],
      [
        'What is the output of System.out.println(5 + 3 + "Java")?',
        '8Java',
        '53Java',
        'Java8',
        'Error',
      ],
      [
        'Which method converts the string "10" into an int?',
        'Integer.parseInt()',
        'String.toInt()',
        'int.parse()',
        'Convert.toInt()',
      ],
      [
        'What is a class?',
        'A blueprint for creating objects',
        'A running instance of an object',
        'A type of loop',
        'A package name',
      ],
      [
        'What is an object?',
        'An instance of a class',
        'A blueprint of a class',
        'A package',
        'A comment',
      ],
      ['Which keyword creates an object?', 'new', 'create', 'make', 'object'],
      [
        'What is a constructor?',
        'A special method that initialises an object',
        'A method that destroys an object',
        'A variable of a class',
        'A type of loop',
      ],
      [
        'What must the name of a constructor be?',
        'Same as the class name',
        'init',
        'main',
        'Any name',
      ],
      ['What return type does a constructor have?', 'None, not even void', 'void', 'int', 'Object'],
      ['Which keyword refers to the current object?', 'this', 'self', 'current', 'me'],
      [
        'Which keyword makes a class inherit another class?',
        'extends',
        'implements',
        'inherits',
        'derive',
      ],
      ['Which keyword refers to the parent class?', 'super', 'parent', 'base', 'this'],
      [
        'Can a Java class extend more than one class?',
        'No',
        'Yes',
        'Only two classes',
        'Only abstract classes',
      ],
      [
        'Which keyword is used by a class to use an interface?',
        'implements',
        'extends',
        'inherits',
        'uses',
      ],
      ['How many interfaces can a class implement?', 'Any number', 'Only one', 'Only two', 'None'],
      [
        'What is method overloading?',
        'Same method name with different parameters',
        'Redefining a parent method in the child class',
        'Hiding a method',
        'Calling a method twice',
      ],
      [
        'What is method overriding?',
        'A child class giving its own version of a parent method',
        'Same method name with different parameters',
        'Two classes with the same name',
        'Making a method private',
      ],
      [
        'Which annotation marks an overridden method?',
        '@Override',
        '@Overload',
        '@Super',
        '@Replace',
      ],
      [
        'What is polymorphism?',
        'One thing behaving in many forms',
        'Hiding internal details',
        'Reusing a parent class',
        'Wrapping data and methods',
      ],
      [
        'What is encapsulation?',
        'Wrapping data and methods together and hiding the data',
        'One class acquiring properties of another',
        'One name with many forms',
        'Creating arrays of objects',
      ],
      [
        'What is abstraction?',
        'Hiding implementation details and showing only essentials',
        'Acquiring properties of another class',
        'Many methods with the same name',
        'Combining two classes',
      ],
      [
        'What is inheritance?',
        'A class acquiring the properties of another class',
        'Wrapping data in a class',
        'Using one name for many methods',
        'Deleting an object',
      ],
      [
        'Which access modifier makes a member visible everywhere?',
        'public',
        'private',
        'protected',
        'default',
      ],
      [
        'Which access modifier makes a member accessible only inside its own class?',
        'private',
        'public',
        'protected',
        'static',
      ],
      [
        'Which keyword makes a member belong to the class instead of an object?',
        'static',
        'final',
        'const',
        'class',
      ],
      [
        'Which keyword stops a class from being inherited?',
        'final',
        'static',
        'abstract',
        'private',
      ],
      [
        'Which keyword stops a method from being overridden?',
        'final',
        'static',
        'abstract',
        'const',
      ],
      [
        'What is true about an abstract class?',
        'It cannot be instantiated directly',
        'It cannot have any methods',
        'It must be final',
        'It cannot be extended',
      ],
      [
        'What does an abstract method have?',
        'No body',
        'A body always',
        'Private access only',
        'No name',
      ],
      [
        'What does an interface mainly contain?',
        'Method declarations that a class must implement',
        'Only variables',
        'Only constructors',
        'Only the main method',
      ],
      ['Which keyword explicitly throws an exception object?', 'throw', 'raise', 'catch', 'error'],
      [
        'Which block always runs whether an exception occurs or not?',
        'finally',
        'catch',
        'try',
        'throw',
      ],
      ['Which block handles an exception?', 'catch', 'try', 'finally', 'handle'],
      [
        'Which keyword in a method header says it may pass on an exception?',
        'throws',
        'throw',
        'raises',
        'exception',
      ],
      [
        'When does an ArithmeticException occur?',
        'Dividing an integer by zero',
        'Using a null reference',
        'Using an invalid array index',
        'Converting a wrong type',
      ],
      [
        'When does a NullPointerException occur?',
        'Using a reference that is null',
        'Dividing by zero',
        'Running out of memory',
        'A file is missing',
      ],
      [
        'Which of these is a checked exception?',
        'IOException',
        'NullPointerException',
        'ArithmeticException',
        'ArrayIndexOutOfBoundsException',
      ],
      [
        'Which class is the superclass of all errors and exceptions?',
        'Throwable',
        'Exception',
        'Error',
        'RuntimeException',
      ],
      ['Which class is the root of all Java classes?', 'Object', 'Class', 'Main', 'Base'],
      [
        'Which package contains the collection classes such as ArrayList?',
        'java.util',
        'java.lang',
        'java.io',
        'java.net',
      ],
      ['Which collection is a resizable array?', 'ArrayList', 'Array', 'HashSet', 'TreeMap'],
      [
        'Which collection does not allow duplicate elements?',
        'HashSet',
        'ArrayList',
        'LinkedList',
        'Vector',
      ],
      ['Which collection stores key-value pairs?', 'HashMap', 'ArrayList', 'HashSet', 'LinkedList'],
      ['Which method adds an element to an ArrayList?', 'add()', 'push()', 'append()', 'put()'],
      [
        'Which method gives the number of elements in an ArrayList?',
        'size()',
        'length',
        'length()',
        'count()',
      ],
      [
        'Which method gets a value from a Map using its key?',
        'get()',
        'fetch()',
        'find()',
        'read()',
      ],
      ['Which interface is implemented by ArrayList?', 'List', 'Map', 'Set', 'Queue'],
      [
        'Which collection class is based on a doubly linked list?',
        'LinkedList',
        'ArrayList',
        'HashSet',
        'TreeSet',
      ],
      ['What is the wrapper class of the int data type?', 'Integer', 'Int', 'Intg', 'Digit'],
      [
        'What is autoboxing?',
        'Automatic conversion of a primitive into its wrapper object',
        'Converting an object into a string',
        'Compiling code to bytecode',
        'Casting a double to an int',
      ],
      [
        'Which operator checks whether an object belongs to a class?',
        'instanceof',
        'typeof',
        'isa',
        'classof',
      ],
      ['Which class is extended to create a thread?', 'Thread', 'Process', 'Task', 'Worker'],
      ['Which method starts a new thread?', 'start()', 'run()', 'begin()', 'execute()'],
      [
        'What is garbage collection?',
        'Automatic freeing of memory used by unused objects',
        'Deleting objects manually with delete',
        'Compiling the code again',
        'Closing open files',
      ],
      ['Where are Java objects stored in memory?', 'Heap', 'Stack', 'Register', 'ROM'],
      [
        'Which keyword declares the package of a class?',
        'package',
        'namespace',
        'directory',
        'folder',
      ],
      [
        'What does the JIT compiler do?',
        'Converts bytecode to machine code while the program runs',
        'Creates JAR files',
        'Edits source code',
        'Collects garbage',
      ],
      [
        'Why is the main method declared static?',
        'The JVM can call it without creating an object',
        'It must be private',
        'It returns a value',
        'It is a constructor',
      ],
    ],
  },
});

/* ===== questions5.js ===== */
// DCA SUBJECTS: MS Word, MS Excel, MS PowerPoint (50 simple questions each) + DCA Full Test.
// Same format: [question, CORRECT answer, wrong 1, wrong 2, wrong 3]
// "fixed" means the test starts directly with that many questions (no 10 / 25 / 50 choice).
(function () {
  var WORD = [
    [
      'Which program is used to type letters and documents?',
      'MS Word',
      'MS Excel',
      'MS PowerPoint',
      'MS Paint',
    ],
    ['What is the default file extension of a Word file?', '.docx', '.xlsx', '.pptx', '.mp3'],
    ['Which shortcut makes selected text bold?', 'Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Ctrl + P'],
    ['Which shortcut makes selected text italic?', 'Ctrl + I', 'Ctrl + B', 'Ctrl + U', 'Ctrl + L'],
    ['Which shortcut underlines selected text?', 'Ctrl + U', 'Ctrl + B', 'Ctrl + I', 'Ctrl + T'],
    ['Which shortcut saves a file?', 'Ctrl + S', 'Ctrl + P', 'Ctrl + N', 'Ctrl + O'],
    ['Which shortcut prints a document?', 'Ctrl + P', 'Ctrl + S', 'Ctrl + N', 'Ctrl + X'],
    ['Which shortcut opens a new blank document?', 'Ctrl + N', 'Ctrl + O', 'Ctrl + S', 'Ctrl + W'],
    ['Which shortcut copies selected text?', 'Ctrl + C', 'Ctrl + V', 'Ctrl + X', 'Ctrl + Z'],
    ['Which shortcut pastes copied text?', 'Ctrl + V', 'Ctrl + C', 'Ctrl + X', 'Ctrl + A'],
    ['Which shortcut cuts selected text?', 'Ctrl + X', 'Ctrl + C', 'Ctrl + V', 'Ctrl + D'],
    ['Which shortcut undoes the last action?', 'Ctrl + Z', 'Ctrl + Y', 'Ctrl + X', 'Ctrl + U'],
    ['Which shortcut redoes an action you undid?', 'Ctrl + Y', 'Ctrl + Z', 'Ctrl + C', 'Ctrl + R'],
    ['Which shortcut selects the whole document?', 'Ctrl + A', 'Ctrl + S', 'Ctrl + C', 'Ctrl + L'],
    ['Which shortcut opens the Find box?', 'Ctrl + F', 'Ctrl + H', 'Ctrl + G', 'Ctrl + K'],
    [
      'Which shortcut opens the Find and Replace box?',
      'Ctrl + H',
      'Ctrl + F',
      'Ctrl + P',
      'Ctrl + B',
    ],
    ['Which shortcut centres the text?', 'Ctrl + E', 'Ctrl + L', 'Ctrl + R', 'Ctrl + J'],
    ['Which shortcut aligns the text to the left?', 'Ctrl + L', 'Ctrl + E', 'Ctrl + R', 'Ctrl + J'],
    ['Which tab has the Table and Picture buttons?', 'Insert', 'Home', 'View', 'Review'],
    ['Which tab has the Bold, Italic and Font options?', 'Home', 'Insert', 'Layout', 'Review'],
    ['Which tab has the Spelling and Grammar check?', 'Review', 'Home', 'Insert', 'View'],
    [
      'Which tab is used to change page margins and orientation?',
      'Layout',
      'Home',
      'Insert',
      'References',
    ],
    [
      'Which feature finds spelling mistakes in a document?',
      'Spell Check',
      'Mail Merge',
      'Header',
      'Table',
    ],
    [
      'What is the default page orientation in Word?',
      'Portrait',
      'Landscape',
      'Square',
      'Circular',
    ],
    [
      'What does Landscape orientation mean?',
      'The page is wider than it is tall',
      'The page is taller than it is wide',
      'The page has no margin',
      'The page is blank',
    ],
    ['Which part appears at the top of every page?', 'Header', 'Footer', 'Margin', 'Table'],
    ['Which part appears at the bottom of every page?', 'Footer', 'Header', 'Border', 'Caption'],
    ['Which tab is used to add page numbers?', 'Insert', 'Home', 'Review', 'Mailings'],
    [
      'Which feature puts a dot before each line of a list?',
      'Bullets',
      'Numbering',
      'Table',
      'Border',
    ],
    [
      'Which feature puts 1, 2, 3 before each line of a list?',
      'Numbering',
      'Bullets',
      'Indent',
      'Margin',
    ],
    [
      'Which box is used to change the size of the text?',
      'Font Size',
      'Zoom',
      'Ruler',
      'Page Break',
    ],
    [
      'Which tool copies the look of one text to another text?',
      'Format Painter',
      'Spell Check',
      'Find',
      'Mail Merge',
    ],
    [
      'Which feature sends the same letter to many people?',
      'Mail Merge',
      'Track Changes',
      'Header',
      'Zoom',
    ],
    [
      'Which feature shows the changes made by other people?',
      'Track Changes',
      'Spell Check',
      'Page Break',
      'Table',
    ],
    [
      'Which option shows how the page will look before printing?',
      'Print Preview',
      'Spell Check',
      'Undo',
      'Find',
    ],
    [
      'A table is made of which two parts?',
      'Rows and columns',
      'Only rows',
      'Only headers',
      'Only pictures',
    ],
    [
      'What is the box formed by a row and a column in a table called?',
      'Cell',
      'Page',
      'Line',
      'Margin',
    ],
    [
      'Which option joins two or more cells into one cell?',
      'Merge Cells',
      'Split Cells',
      'Delete Table',
      'Sort',
    ],
    [
      'Which option divides one cell into many cells?',
      'Split Cells',
      'Merge Cells',
      'Align',
      'Border',
    ],
    ['Which key starts a new paragraph?', 'Enter', 'Shift', 'Tab', 'Esc'],
    [
      'Which key deletes the letter on the left side of the cursor?',
      'Backspace',
      'Delete',
      'Tab',
      'Enter',
    ],
    [
      'Which key deletes the letter on the right side of the cursor?',
      'Delete',
      'Backspace',
      'Home',
      'End',
    ],
    ['Which key moves the cursor to the start of the line?', 'Home', 'End', 'Page Up', 'Tab'],
    ['Which key moves the cursor to the end of the line?', 'End', 'Home', 'Tab', 'Shift'],
    [
      'Which tool helps to set margins and indents on a page?',
      'Ruler',
      'Zoom',
      'Status bar',
      'Scroll bar',
    ],
    [
      'What is WordArt used for?',
      'Making stylish decorative text',
      'Checking spelling',
      'Printing pages',
      'Making tables',
    ],
    [
      'What does Justify alignment do?',
      'Makes text even on both the left and right sides',
      'Moves text to the centre',
      'Aligns text to the left only',
      'Aligns text to the right only',
    ],
    [
      'What does a Page Break do?',
      'Moves the next content to a new page',
      'Deletes a page',
      'Adds a table',
      'Saves the file',
    ],
    ['Which command saves a file with a new name?', 'Save As', 'Save', 'Print', 'Close'],
    [
      'Which option shows how many words are in the document?',
      'Word Count',
      'Mail Merge',
      'Header',
      'Margin',
    ],
  ];
  var EXCEL = [
    ['What is the default file extension of an Excel file?', '.xlsx', '.docx', '.pptx', '.txt'],
    ['What is an Excel file called?', 'Workbook', 'Presentation', 'Letter', 'Table'],
    ['A workbook contains many:', 'Worksheets', 'Slides', 'Paragraphs', 'Fonts'],
    ['What do you call the box formed by a row and a column?', 'Cell', 'Page', 'Slide', 'Margin'],
    [
      'How are columns named in Excel?',
      'With letters (A, B, C)',
      'With numbers (1, 2, 3)',
      'With symbols',
      'With colours',
    ],
    [
      'How are rows named in Excel?',
      'With numbers (1, 2, 3)',
      'With letters (A, B, C)',
      'With symbols',
      'With colours',
    ],
    ['What is the address of the cell in column B and row 3?', 'B3', '3B', 'B-3', '3-B'],
    ['A formula in Excel always starts with which symbol?', '=', '#', '@', '&'],
    ['Which function adds numbers?', 'SUM', 'ADD', 'TOTAL', 'PLUS'],
    ['Which function finds the average of numbers?', 'AVERAGE', 'AVG', 'MEAN', 'TOTAL'],
    ['Which function finds the biggest number?', 'MAX', 'HIGH', 'TOP', 'BIG'],
    ['Which function finds the smallest number?', 'MIN', 'LOW', 'LEAST', 'BOTTOM'],
    ['Which function counts the cells that have numbers?', 'COUNT', 'NUMBERS', 'TOTAL', 'COUNTALL'],
    [
      'Which function checks a condition and gives one result for true and another for false?',
      'IF',
      'SUM',
      'COUNT',
      'MAX',
    ],
    ['What is the answer of =5+3*2 in Excel?', '11', '16', '13', '10'],
    ['What is the answer of =10/2 in Excel?', '5', '20', '8', '12'],
    ['Which symbol is used for multiplication in a formula?', '*', 'x', '/', '^'],
    ['Which symbol is used for division in a formula?', '/', '*', '%', '÷'],
    ['Which key lets you edit the selected cell?', 'F2', 'F5', 'F7', 'F12'],
    [
      'Which button quickly adds a column of numbers?',
      'AutoSum',
      'Format Painter',
      'Filter',
      'Sort',
    ],
    [
      'What does Sort do?',
      'Arranges data in ascending or descending order',
      'Adds the numbers',
      'Deletes the sheet',
      'Changes the font colour',
    ],
    [
      'What does Filter do?',
      'Shows only the rows that match a condition',
      'Adds the numbers',
      'Prints the sheet',
      'Hides all columns',
    ],
    [
      'What is a chart used for?',
      'To show data as a picture or graph',
      'To type letters',
      'To make slides',
      'To print envelopes',
    ],
    [
      'Which chart is best to show parts of a whole?',
      'Pie chart',
      'Line chart',
      'Column chart',
      'Scatter chart',
    ],
    [
      'Which chart is best to show a change over time?',
      'Line chart',
      'Pie chart',
      'Donut chart',
      'Radar chart',
    ],
    [
      'Which tool copies the formatting of one cell to other cells?',
      'Format Painter',
      'Sort',
      'Filter',
      'Chart',
    ],
    [
      'What does Freeze Panes do?',
      'Keeps top rows or first columns visible while scrolling',
      'Deletes the rows',
      'Locks the file with a password',
      'Prints the sheet',
    ],
    [
      'What does $A$1 mean?',
      'A fixed (absolute) cell reference',
      'A relative cell reference',
      'Two cells added together',
      'An error',
    ],
    [
      'What does Merge and Center do?',
      'Joins selected cells into one and centres the text',
      'Splits one cell into many',
      'Deletes the text',
      'Sorts the data',
    ],
    [
      'What does Wrap Text do?',
      'Shows long text on many lines inside one cell',
      'Deletes extra text',
      'Makes the text bold',
      'Hides the text',
    ],
    [
      'Which feature changes the colour of cells automatically based on their value?',
      'Conditional Formatting',
      'Sort',
      'Freeze Panes',
      'Merge Cells',
    ],
    ['Which function counts the cells that meet a condition?', 'COUNTIF', 'SUMIF', 'IF', 'MAX'],
    [
      'Which function adds only the cells that meet a condition?',
      'SUMIF',
      'COUNTIF',
      'AVERAGE',
      'MIN',
    ],
    [
      'What does ##### in a cell mean?',
      'The column is too narrow to show the value',
      'The formula is correct',
      'The file is saved',
      'The cell is empty',
    ],
    [
      'Which shortcut starts a new line inside the same cell?',
      'Alt + Enter',
      'Ctrl + Enter',
      'Shift + Enter',
      'Tab',
    ],
    [
      'What is a range in Excel?',
      'A group of selected cells',
      'A single cell',
      'A sheet name',
      'A chart',
    ],
    [
      'What does A1:A5 mean?',
      'The cells from A1 to A5',
      'Only A1 and A5',
      'A1 plus A5',
      'A1 divided by A5',
    ],
    [
      'What is the small square at the bottom right corner of a cell called?',
      'Fill handle',
      'Cell border',
      'Sheet tab',
      'Name box',
    ],
    [
      'Which part at the bottom lets you move between sheets?',
      'Sheet tabs',
      'Title bar',
      'Ribbon',
      'Zoom slider',
    ],
    [
      'Where can you see and edit the formula of a cell?',
      'Formula bar',
      'Title bar',
      'Status bar',
      'Sheet tab',
    ],
    ["Which function gives only today's date (no time)?", 'TODAY', 'NOW', 'TIME', 'DAY'],
    ['Which symbol joins two pieces of text in a formula?', '&', '+', '#', '@'],
    ['Which function counts the number of characters in a text?', 'LEN', 'COUNT', 'SIZE', 'CHARS'],
    ['Which function changes text to capital letters?', 'UPPER', 'CAPITAL', 'BIG', 'CAPS'],
    [
      'What does VLOOKUP do?',
      'Finds a value in the first column and gives a value from the same row',
      'Adds all the numbers',
      'Draws a chart',
      'Sorts the data',
    ],
    [
      'Which tool summarises a large amount of data quickly?',
      'PivotTable',
      'Spell Check',
      'Header',
      'Format Painter',
    ],
    [
      'Which feature stops wrong data from being typed in a cell?',
      'Data Validation',
      'Sort',
      'Chart',
      'Zoom',
    ],
    [
      'Which option locks a sheet so others cannot change it?',
      'Protect Sheet',
      'Freeze Panes',
      'Filter',
      'Sort',
    ],
    ['Which key moves the cursor to the next cell on the right?', 'Tab', 'Enter', 'Esc', 'Delete'],
    [
      'What does Ctrl + Home do in Excel?',
      'Goes to cell A1',
      'Saves the file',
      'Closes the sheet',
      'Prints the sheet',
    ],
  ];
  var PPT = [
    ['What is the default file extension of a PowerPoint file?', '.pptx', '.docx', '.xlsx', '.txt'],
    ['What is a PowerPoint file called?', 'Presentation', 'Workbook', 'Document', 'Table'],
    ['A presentation is made of many:', 'Slides', 'Cells', 'Paragraphs', 'Rows'],
    ['Which key starts the slide show from the first slide?', 'F5', 'F2', 'F7', 'F12'],
    [
      'Which shortcut starts the slide show from the current slide?',
      'Shift + F5',
      'F5',
      'Ctrl + F5',
      'Alt + F5',
    ],
    ['Which key ends the slide show?', 'Esc', 'Enter', 'Tab', 'Delete'],
    ['Which shortcut adds a new slide?', 'Ctrl + M', 'Ctrl + N', 'Ctrl + S', 'Ctrl + P'],
    [
      'Which tab is used to add pictures, tables and shapes?',
      'Insert',
      'Transitions',
      'Review',
      'View',
    ],
    [
      'Which tab gives an effect when moving from one slide to the next?',
      'Transitions',
      'Animations',
      'Design',
      'Review',
    ],
    [
      'Which tab makes text and pictures move inside a slide?',
      'Animations',
      'Transitions',
      'Design',
      'View',
    ],
    ['Which tab has themes and colour designs?', 'Design', 'Home', 'Review', 'Insert'],
    [
      'Which view shows all slides as small pictures?',
      'Slide Sorter',
      'Normal view',
      'Reading view',
      'Notes Page',
    ],
    [
      'Which view is mostly used to edit one slide at a time?',
      'Normal view',
      'Slide Sorter',
      'Notes Page',
      'Slide Show',
    ],
    ['Where do you type speaker notes?', 'Notes pane', 'Slide Master', 'Ruler', 'Status bar'],
    [
      'What is a slide layout?',
      'The arrangement of title and content boxes on a slide',
      'A moving effect',
      'A saved file',
      'A printed page',
    ],
    [
      'What is a theme?',
      'A ready-made set of colours, fonts and design',
      'A moving effect',
      'A speaker note',
      'A page number',
    ],
    [
      'What is a transition?',
      'An effect shown when one slide changes to the next slide',
      'A text box',
      'A table',
      'A page number',
    ],
    [
      'What is an animation?',
      'An effect that makes text or objects move on a slide',
      'A saved file',
      'A printed page',
      'A spell check',
    ],
    [
      'What does the Slide Master do?',
      'Controls the design of all slides together',
      'Deletes all slides',
      'Prints the slides',
      'Plays music',
    ],
    ['Which shortcut makes selected text bold?', 'Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Ctrl + P'],
    ['Which shortcut saves the presentation?', 'Ctrl + S', 'Ctrl + P', 'Ctrl + N', 'Ctrl + O'],
    ['Which shortcut undoes the last action?', 'Ctrl + Z', 'Ctrl + Y', 'Ctrl + X', 'Ctrl + U'],
    ['Which shortcut copies the selected item?', 'Ctrl + C', 'Ctrl + V', 'Ctrl + X', 'Ctrl + Z'],
    ['Which shortcut pastes the copied item?', 'Ctrl + V', 'Ctrl + C', 'Ctrl + X', 'Ctrl + A'],
    [
      'What does Ctrl + A do?',
      'Selects everything',
      'Saves the file',
      'Prints the slide',
      'Closes the slide',
    ],
    [
      'What is a placeholder?',
      'A box on a slide where you add text or a picture',
      'A moving effect',
      'A saved file',
      'A slide show',
    ],
    [
      'Which box lets you type text anywhere on a slide?',
      'Text Box',
      'Chart',
      'Table',
      'Hyperlink',
    ],
    [
      'Which feature puts a dot before each line of a list?',
      'Bullets',
      'Numbering',
      'Transition',
      'Theme',
    ],
    [
      'Which feature puts 1, 2, 3 before each line of a list?',
      'Numbering',
      'Bullets',
      'Transition',
      'Theme',
    ],
    [
      'Which feature adds a link to a website or another slide?',
      'Hyperlink',
      'Transition',
      'Theme',
      'Layout',
    ],
    [
      'Which view shows the slide show on the full screen?',
      'Slide Show view',
      'Slide Sorter',
      'Notes Page',
      'Outline',
    ],
    [
      'What is the first slide of a presentation usually called?',
      'Title slide',
      'Last slide',
      'Master slide',
      'Blank slide',
    ],
    ['Which layout gives an empty slide?', 'Blank', 'Title Only', 'Two Content', 'Comparison'],
    [
      'What does Duplicate Slide do?',
      'Makes a copy of the selected slide',
      'Deletes the slide',
      'Hides the slide',
      'Prints the slide',
    ],
    [
      'How do you delete a slide?',
      'Select the slide and press Delete',
      'Press F5',
      'Press Ctrl + B',
      'Press Tab',
    ],
    [
      'How do you change the order of slides?',
      'Drag the slide up or down in the slide panel',
      'Press Ctrl + B',
      'Change the theme',
      'Delete the slide',
    ],
    [
      'Which print option puts several slides on one page?',
      'Handouts',
      'Transitions',
      'Animations',
      'Themes',
    ],
    ['Which button adds slide numbers?', 'Slide Number', 'Transition', 'Theme', 'Layout'],
    [
      'Which option adds the date and footer text to slides?',
      'Header and Footer',
      'Transitions',
      'Animations',
      'Themes',
    ],
    ['Which tab has the Spelling check?', 'Review', 'Design', 'Animations', 'Transitions'],
    [
      'What is SmartArt?',
      'Ready-made diagrams to show lists and steps',
      'A spell checker',
      'A moving effect',
      'A printed page',
    ],
    [
      'What is a chart used for in a slide?',
      'To show numbers as a graph',
      'To type notes',
      'To change the theme',
      'To play music',
    ],
    [
      'Text on a slide should be:',
      'Short and easy to read',
      'Very long paragraphs',
      'Very tiny',
      'Hard to see',
    ],
    [
      'Which setting moves to the next slide automatically after some seconds?',
      'Advance slide after a set time',
      'Change theme colour',
      'Add speaker notes',
      'Insert a table',
    ],
    [
      'Which key moves to the next slide during a slide show?',
      'Right arrow key',
      'Esc key',
      'F1 key',
      'Print Screen key',
    ],
    [
      'Which key goes back to the previous slide during a slide show?',
      'Left arrow key',
      'Esc key',
      'F5 key',
      'Insert key',
    ],
    ['Can a presentation be saved as a PDF file?', 'Yes', 'No', 'Only in Word', 'Only in Excel'],
    [
      'Which file type opens directly as a slide show?',
      'PowerPoint Show (.ppsx)',
      'Word file (.docx)',
      'Excel file (.xlsx)',
      'Text file (.txt)',
    ],
    [
      'What does Rehearse Timings do?',
      'Records the time spent on each slide',
      'Deletes the slides',
      'Changes the theme',
      'Prints the notes',
    ],
    ['Which tool draws shapes like a circle or an arrow?', 'Shapes', 'Table', 'Chart', 'Hyperlink'],
  ];
  function uniq(a) {
    var s = {};
    return a.filter(function (r) {
      if (s[r[0]]) return false;
      s[r[0]] = 1;
      return true;
    });
  }
  Object.assign(QUIZ, {
    dca_word: {
      name: 'DCA: MS Word',
      desc: 'Typing, formatting, tables and printing',
      color: '#1d4ed8',
      color2: '#60a5fa',
      ink: '#ffffff',
      tag: 'DOC',
      fixed: 50,
      q: WORD,
    },
    dca_excel: {
      name: 'DCA: MS Excel',
      desc: 'Cells, formulas, functions and charts',
      color: '#0891b2',
      color2: '#22d3ee',
      ink: '#ffffff',
      tag: 'XLS',
      fixed: 50,
      q: EXCEL,
    },
    dca_ppt: {
      name: 'DCA: MS PowerPoint',
      desc: 'Slides, themes, transitions and animations',
      color: '#ea580c',
      color2: '#fb923c',
      ink: '#ffffff',
      tag: 'PPT',
      fixed: 50,
      q: PPT,
    },
    dca: {
      name: 'DCA: Full Test',
      desc: 'Word + Excel + PowerPoint together',
      color: '#c026d3',
      color2: '#e879f9',
      ink: '#ffffff',
      tag: 'DCA',
      fixed: 100,
      q: uniq(WORD.concat(EXCEL, PPT)),
    },
  });
})();

/* ===== questions6.js ===== */
// C LANGUAGE TOPIC-WISE SUBJECTS (from the C notes). Same format: [question, CORRECT answer, wrong 1, wrong 2, wrong 3]
// ORDER: basic concept, data type, variable, operator, decision/looping/control, array-string, function, pointer, structure-union-math, enum and other
Object.assign(QUIZ, {
  c_basic: {
    name: 'C: Basic Concepts',
    desc: 'History, tokens, syntax, structure and printf/scanf',
    color: '#be185d',
    color2: '#f472b6',
    ink: '#ffffff',
    tag: 'C1',
    q: [
      [
        'Who developed the C language?',
        'Dennis Ritchie',
        'Ken Thompson',
        'Martin Richards',
        'Bjarne Stroustrup',
      ],
      [
        'C was developed at which place?',
        'Bell Laboratories',
        'Microsoft',
        'Sun Microsystems',
        'Netscape',
      ],
      [
        'C was mainly created to develop which operating system?',
        'UNIX',
        'Windows',
        'Android',
        'DOS',
      ],
      ['Which language came just before C?', 'B', 'Java', 'C++', 'Python'],
      ['How many keywords are there in C?', '32', '28', '40', '64'],
      ['Which is a valid identifier in C?', 'total_marks', '1age', 'student name', 'int'],
      [
        'Which header file is needed for printf() and scanf()?',
        'stdio.h',
        'string.h',
        'math.h',
        'ctype.h',
      ],
      ['Which symbol ends a statement in C?', ';', '.', ':', ','],
      ['Which symbol starts a single line comment in C?', '//', '##', '--', '<!--'],
      [
        'Which section of a C program contains #include?',
        'Link section',
        'Documentation section',
        'Definition section',
        'Global declaration section',
      ],
      [
        'Where does the execution of a C program begin?',
        'main() function',
        'First function written',
        'printf() statement',
        'Header file',
      ],
      ['Which of these is a string constant?', '"Hello"', "'A'", '3.14', '100'],
    ],
  },
  c_datatype: {
    name: 'C: Data Types',
    desc: 'Basic, user-defined and derived data types',
    color: '#a21caf',
    color2: '#e879f9',
    ink: '#ffffff',
    tag: 'C2',
    q: [
      ['Which data type stores whole numbers?', 'int', 'float', 'char', 'double'],
      ['Which data type stores a single character?', 'char', 'int', 'void', 'float'],
      [
        'Which data type gives higher precision for decimal numbers?',
        'double',
        'float',
        'int',
        'char',
      ],
      ['What does void represent?', 'No value', 'Zero', 'A decimal number', 'A character'],
      ['Which of these is a user-defined data type?', 'struct', 'int', 'pointer', 'array'],
      ['Which of these is a derived data type?', 'array', 'enum', 'union', 'char'],
      ['Which of these is not a basic data type?', 'union', 'int', 'char', 'double'],
      [
        'What is typedef used for?',
        'Giving a new name (alias) to an existing data type',
        'Creating an array',
        'Allocating memory',
        'Defining a loop',
      ],
      [
        'In a union, all members share ______.',
        'The same memory location',
        'Separate memory',
        'Only registers',
        'Only files',
      ],
      [
        'enum is used to define a set of ______.',
        'Named integer constants',
        'Named strings',
        'Functions',
        'Arrays',
      ],
      [
        'What does a pointer store?',
        'The memory address of another variable',
        'A single character',
        'A decimal value',
        'A function body',
      ],
      ['How many main categories of data types are there in C?', '3', '2', '4', '5'],
    ],
  },
  c_variable: {
    name: 'C: Variables',
    desc: 'Declaration, naming rules, type modifiers and format specifiers',
    color: '#7e22ce',
    color2: '#c084fc',
    ink: '#ffffff',
    tag: 'C3',
    q: [
      [
        'What is a variable in C?',
        'A named memory location whose value can change',
        'A fixed value',
        'A header file',
        'A keyword',
      ],
      ['Which is a valid variable name?', 'num1', '1num', 'my name', 'float'],
      [
        'Variable names in C are ______.',
        'Case-sensitive',
        'Not case-sensitive',
        'Always uppercase',
        'Always digits',
      ],
      [
        'Which is the correct way to declare a variable?',
        'data_type variable_name;',
        'variable_name data_type;',
        'declare variable_name;',
        'var variable_name;',
      ],
      ['In int a = 10; what is 10?', 'Value', 'Data type', 'Variable name', 'Keyword'],
      [
        'Which type modifier allows only zero and positive values?',
        'unsigned',
        'signed',
        'short',
        'long',
      ],
      [
        'Which type modifier increases the range of an integer?',
        'long',
        'short',
        'unsigned',
        'char',
      ],
      [
        'Which modifier allows both positive and negative values?',
        'signed',
        'unsigned',
        'short',
        'const',
      ],
      ['Which format specifier is used for float?', '%f', '%d', '%c', '%s'],
      ['Which format specifier is used for double in scanf()?', '%lf', '%d', '%c', '%s'],
      ['Which format specifier is used for a string?', '%s', '%c', '%d', '%f'],
      ['Which symbol is used before a variable name in scanf()?', '&', '*', '#', '@'],
    ],
  },
  c_operator: {
    name: 'C: Operators and Expressions',
    desc: 'Arithmetic, relational, logical, bitwise and special operators',
    color: '#6d28d9',
    color2: '#a78bfa',
    ink: '#ffffff',
    tag: 'C4',
    q: [
      ['Which operator gives the remainder of a division?', '%', '/', '*', '&'],
      ['What is the output?\nint a = 10, b = 3;\nprintf("%d", a / b);', '3', '3.33', '1', '4'],
      ['What is the output?\nint a = 10, b = 3;\nprintf("%d", a % b);', '1', '3', '0', '3.33'],
      [
        'A relational operator gives which result?',
        '1 or 0',
        'Only 1',
        'The text true or false',
        '-1',
      ],
      ['What does && mean?', 'Logical AND', 'Logical OR', 'Logical NOT', 'Bitwise AND'],
      [
        'What is the output?\nint a = 5, b;\nb = a++;\nprintf("%d %d", a, b);',
        '6 5',
        '6 6',
        '5 5',
        '5 6',
      ],
      [
        'What is the output?\nint a = 5, b;\nb = --a;\nprintf("%d %d", a, b);',
        '4 4',
        '4 5',
        '5 4',
        '5 5',
      ],
      [
        'What is the output?\nint a = 10;\na += 5;\na *= 2;\nprintf("%d", a);',
        '30',
        '25',
        '15',
        '20',
      ],
      [
        'What is the value of x?\nint a = 10, b = 20;\nint x = (a > b) ? a : b;',
        '20',
        '10',
        '30',
        '0',
      ],
      ['What is the output of 5 & 3 (bitwise AND)?', '1', '0', '7', '8'],
      [
        'What does the sizeof operator return?',
        'Size in bytes',
        'Memory address',
        'Stored value',
        'Type name',
      ],
      ['Which operator accesses a structure member using a pointer?', '->', '.', '&', '::'],
    ],
  },
  c_if: {
    name: 'C: Decision, Looping and Control Statements',
    desc: 'if, switch, while, do-while, for, break, continue and goto',
    color: '#4338ca',
    color2: '#818cf8',
    ink: '#ffffff',
    tag: 'C5',
    q: [
      [
        'Which statement runs one block if the condition is true and another block if it is false?',
        'if-else',
        'switch',
        'goto',
        'break',
      ],
      ['Which loop always executes at least once?', 'do-while', 'while', 'for', 'None of these'],
      [
        'What is the output?\nint i;\nfor (i = 1; i <= 5; i++)\n  printf("%d ", i);',
        '1 2 3 4 5',
        '1 2 3 4',
        '0 1 2 3 4',
        '2 3 4 5',
      ],
      [
        'What does the break statement do inside a loop?',
        'Stops the loop immediately',
        'Skips the current iteration',
        'Jumps to a label',
        'Restarts the loop',
      ],
      [
        'What does the continue statement do?',
        'Skips the current iteration',
        'Stops the loop',
        'Ends the program',
        'Jumps to a label',
      ],
      [
        'What is the output?\nint i;\nfor (i = 1; i <= 5; i++)\n{\n  if (i == 3) break;\n  printf("%d ", i);\n}',
        '1 2',
        '1 2 3',
        '1 2 4 5',
        '3',
      ],
      ['The goto statement jumps to a ______.', 'Label', 'Function', 'Pointer', 'Array'],
      [
        'When does the default block of a switch run?',
        'When no case matches',
        'When all cases match',
        'Always first',
        'Never',
      ],
      [
        'What is the output?\nint mark = 75;\nif (mark >= 90) printf("A");\nelse if (mark >= 75) printf("B");\nelse if (mark >= 50) printf("C");\nelse printf("Fail");',
        'B',
        'A',
        'C',
        'Fail',
      ],
      [
        'What is the output?\nint i = 1;\nwhile (i <= 3)\n{\n  printf("%d", i);\n  i++;\n}',
        '123',
        '321',
        '12',
        '1234',
      ],
      [
        'Which is the correct syntax of a for loop?',
        'for (initialization; condition; update)',
        'for (condition; update; initialization)',
        'for (update; initialization; condition)',
        'for (initialization, condition, update)',
      ],
      [
        'Which statement stops execution from falling into the next case in a switch?',
        'break',
        'continue',
        'goto',
        'return',
      ],
    ],
  },
  c_array: {
    name: 'C: Arrays and Strings',
    desc: '1D and 2D arrays, strings and string handling functions',
    color: '#1d4ed8',
    color2: '#60a5fa',
    ink: '#ffffff',
    tag: 'C6',
    q: [
      ['Array index in C starts from ______.', '0', '1', '-1', '2'],
      [
        'An array is a collection of elements of the ______.',
        'Same data type',
        'Different data types',
        'Only strings',
        'Only functions',
      ],
      ['How many elements does int num[10]; have?', '10', '9', '11', '1'],
      [
        'Which is a compile time initialization?',
        'int number[3] = {10, 30, 50};',
        'int number[3];',
        'scanf("%d", &number[0]);',
        'number[3] = 10;',
      ],
      [
        'int marks[2][3]; has how many rows and columns?',
        '2 rows and 3 columns',
        '3 rows and 2 columns',
        '6 rows and 1 column',
        '1 row and 6 columns',
      ],
      [
        'What is the output?\nint arr[2][2][2] = {{{1,2},{3,4}},{{5,6},{7,8}}};\nprintf("%d", arr[1][0][1]);',
        '6',
        '5',
        '2',
        '7',
      ],
      ['A string in C ends with which character?', '\\0', '\\n', '\\t', 'Space'],
      [
        'What is the output?\nchar name[] = "Sruthi";\nprintf("%d", strlen(name));',
        '6',
        '7',
        '5',
        '0',
      ],
      [
        'What does strcpy(destination, source) do?',
        'Copies source into destination',
        'Joins two strings',
        'Compares two strings',
        'Finds string length',
      ],
      [
        'What is the output?\nchar a[20] = "Hello ";\nchar b[] = "World";\nstrcat(a, b);\nprintf("%s", a);',
        'Hello World',
        'World',
        'Hello',
        'WorldHello',
      ],
      ['What does strcmp() return when both strings are equal?', '0', '1', '-1', '10'],
      [
        'String handling functions are available in which header file?',
        'string.h',
        'stdio.h',
        'math.h',
        'stdlib.h',
      ],
    ],
  },
  c_function: {
    name: 'C: Functions, Call by Value, Call by Reference and Recursion',
    desc: 'Library and user-defined functions, parameter passing and recursion',
    color: '#0369a1',
    color2: '#38bdf8',
    ink: '#ffffff',
    tag: 'C7',
    q: [
      [
        'What is a function in C?',
        'A block of code that performs a specific task',
        'A kind of variable',
        'A header file',
        'A type of loop',
      ],
      ['Which of these is a library function?', 'printf()', 'greet()', 'add()', 'change()'],
      [
        'A function declaration is also called a ______.',
        'Prototype',
        'Definition',
        'Call',
        'Header',
      ],
      [
        'Which statement is a function call?',
        'result = add(10, 20);',
        'int add(int a, int b);',
        'return a + b;',
        'int add(int a, int b) { }',
      ],
      [
        'Which return type is used when a function returns nothing?',
        'void',
        'int',
        'null',
        'empty',
      ],
      [
        'Call by value passes ______ to the function.',
        'A copy of the value',
        'The address of the variable',
        'The variable name',
        'The data type',
      ],
      [
        'What is the output?\nvoid change(int x) { x = 20; }\nint main()\n{\n  int a = 10;\n  change(a);\n  printf("%d", a);\n}',
        '10',
        '20',
        '0',
        'Error',
      ],
      [
        'Call by reference passes ______ to the function.',
        'The address of the variable',
        'A copy of the value',
        'The variable name',
        'The size of the variable',
      ],
      [
        'What is the output?\nvoid change(int *x) { *x = 20; }\nint main()\n{\n  int a = 10;\n  change(&a);\n  printf("%d", a);\n}',
        '20',
        '10',
        'Address of a',
        'Error',
      ],
      [
        'What is recursion?',
        'A function calling itself',
        'A function calling main()',
        'A loop inside main()',
        'Declaring a function twice',
      ],
      [
        'What stops a recursive function from calling itself forever?',
        'Base condition',
        'Header file',
        'Prototype',
        'Comment',
      ],
      [
        'Which function type takes arguments and returns a value?',
        'int add(int a, int b) { return a + b; }',
        'void add() { }',
        'void add(int a, int b) { }',
        'int add() { return 10; }',
      ],
    ],
  },
  c_pointer: {
    name: 'C: Pointers',
    desc: 'Pointers, & and * operators, arithmetic, dynamic memory and NULL',
    color: '#0e7490',
    color2: '#22d3ee',
    ink: '#ffffff',
    tag: 'C8',
    q: [
      [
        'What is a pointer in C?',
        'A variable that stores the address of another variable',
        'A variable that stores only characters',
        'A type of function',
        'A type of loop',
      ],
      [
        'Which is the correct way to declare an integer pointer?',
        'int *ptr;',
        'int ptr*;',
        '*int ptr;',
        'ptr int;',
      ],
      [
        'What does the & operator do?',
        'Gets the address of a variable',
        'Gets the value at an address',
        'Multiplies two numbers',
        'Declares an array',
      ],
      [
        'What does the * (dereference) operator do on a pointer?',
        'Accesses the value stored at the address',
        'Gets the address of a variable',
        'Finds the size of a variable',
        'Declares a function',
      ],
      [
        'What is the output?\nint a = 10;\nint *ptr = &a;\nprintf("%d", *ptr);',
        '10',
        'Address of a',
        '0',
        'Error',
      ],
      [
        'What is the output?\nint a[] = {10, 20, 30, 40};\nint *ptr = a;\nptr++;\nprintf("%d", *ptr);',
        '20',
        '10',
        '30',
        '40',
      ],
      [
        'What is the output?\nint a[5] = {10, 20, 30, 40, 50};\nint *ptr = a;\nprintf("%d", *(ptr + 2));',
        '30',
        '20',
        '40',
        '50',
      ],
      [
        'Which is the correct declaration of a pointer to pointer?',
        'int **pptr;',
        'int *pptr;',
        'int &pptr;',
        'int pptr**;',
      ],
      [
        'What does malloc() do?',
        'Allocates memory without initializing it',
        'Allocates memory and sets it to zero',
        'Releases memory',
        'Changes the size of memory',
      ],
      [
        'What does calloc() do?',
        'Allocates memory and initializes it to zero',
        'Allocates memory without initializing it',
        'Releases memory',
        'Reads a file',
      ],
      [
        'Which function releases dynamically allocated memory?',
        'free()',
        'malloc()',
        'realloc()',
        'delete()',
      ],
      [
        'What is a NULL pointer?',
        'A pointer that does not point to any valid object',
        'A pointer that points to main()',
        'A pointer that stores zero characters',
        'A pointer to a string',
      ],
    ],
  },
  c_struct: {
    name: 'C: Structure, Union and Math Functions',
    desc: 'struct, union, arrow operator, typedef and math.h functions',
    color: '#0f766e',
    color2: '#2dd4bf',
    ink: '#ffffff',
    tag: 'C9',
    q: [
      ['Which keyword is used to define a structure?', 'struct', 'structure', 'record', 'class'],
      [
        'A structure groups variables of ______ under one name.',
        'Different data types',
        'Only int type',
        'Only char type',
        'Only pointers',
      ],
      [
        'How do you access the member id of structure variable s1?',
        's1.id',
        's1->id',
        's1:id',
        's1#id',
      ],
      [
        'Which operator accesses a member when you have a pointer ptr to a structure?',
        'ptr->id',
        'ptr.id',
        'ptr:id',
        'ptr&id',
      ],
      [
        'In a union, all members ______.',
        'Share the same memory location',
        'Have separate memory',
        'Are stored in registers',
        'Are stored in files',
      ],
      [
        'What is sizeof the union?\nunion Student\n{\n  int id;\n  float mark;\n  char grade;\n};',
        '4 bytes',
        '9 bytes',
        '1 byte',
        '12 bytes',
      ],
      [
        'In a structure, each member has ______.',
        'Its own memory space',
        'Shared memory with all members',
        'No memory',
        'Memory only for the largest member',
      ],
      ['Which uses less memory, usually?', 'Union', 'Structure', 'Both are the same', 'Neither'],
      [
        'What does typedef with a union allow?',
        'Declaring variables without writing the union keyword',
        'Allocating memory at runtime',
        'Sharing memory between files',
        'Looping over members',
      ],
      [
        'Which header file is needed for math functions like sqrt() and pow()?',
        'math.h',
        'stdio.h',
        'string.h',
        'stdlib.h',
      ],
      ['What does sqrt(25) return?', '5.0', '625.0', '12.5', '50.0'],
      ['What does pow(2, 3) return?', '8.0', '6.0', '9.0', '5.0'],
      ['What does ceil(4.2) return?', '5.0', '4.0', '4.2', '4.5'],
      ['What does floor(4.8) return?', '4.0', '5.0', '4.8', '3.0'],
    ],
  },
  c_enum: {
    name: 'C: Enumeration and Other Questions',
    desc: 'enum, storage classes, preprocessor, file handling and dynamic memory',
    color: '#15803d',
    color2: '#4ade80',
    ink: '#ffffff',
    tag: 'C10',
    q: [
      [
        'What is an enum in C?',
        'A set of named integer constants',
        'A set of named strings',
        'A kind of loop',
        'A kind of function',
      ],
      [
        'What is the output?\nenum Day { MONDAY, TUESDAY, WEDNESDAY };\nenum Day today = TUESDAY;\nprintf("%d", today);',
        '1',
        '0',
        '2',
        'TUESDAY',
      ],
      [
        'Which is the default storage class of ordinary local variables?',
        'auto',
        'register',
        'static',
        'extern',
      ],
      [
        'What does the register storage class suggest?',
        'Store the variable in a CPU register for faster access',
        'Keep the value between calls',
        'Define the variable in another file',
        'Delete the variable',
      ],
      [
        'What is special about a local static variable?',
        'It keeps its value between function calls',
        'It is erased after each call',
        'It is stored in a file',
        'It cannot be changed',
      ],
      [
        'What is the output?\nvoid display()\n{\n  static int a = 0;\n  a++;\n  printf("%d ", a);\n}\nmain() calls display() three times.',
        '1 2 3',
        '1 1 1',
        '0 1 2',
        '3 3 3',
      ],
      [
        'What does extern do?',
        'Declares a variable defined elsewhere',
        'Creates a new local variable',
        'Allocates memory at runtime',
        'Deletes a variable',
      ],
      [
        'Which directive defines a macro or symbolic constant?',
        '#define',
        '#include',
        '#undef',
        '#pragma',
      ],
      ['What is the output?\n#define PI 3.14\nprintf("%.2f", PI);', '3.14', 'PI', '3', '3.1'],
      [
        'Which directive ends a conditional compilation block?',
        '#endif',
        '#else',
        '#elif',
        '#undef',
      ],
      [
        'Which fopen() mode creates a new file or overwrites an existing one?',
        '"w"',
        '"r"',
        '"a"',
        '"r+"',
      ],
      ['Which fopen() mode adds data at the end of an existing file?', '"a"', '"w"', '"r"', '"w+"'],
      ['Which function closes an open file?', 'fclose()', 'fopen()', 'fprintf()', 'remove()'],
      [
        'Which function changes the size of previously allocated memory?',
        'realloc()',
        'malloc()',
        'calloc()',
        'free()',
      ],
    ],
  },
});

// ===== PYTHON COURSE: topic-wise subjects =====
(function () {
  QUIZ.py_intro = {
    name: 'Python: Introduction',
    desc: 'History, features, first program',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      [
        'Who developed Python?',
        'Guido van Rossum',
        'Dennis Ritchie',
        'James Gosling',
        'Bjarne Stroustrup',
      ],
      ['Python was first published in which year?', '1991', '1972', '1995', '2008'],
      ['Python is named after?', 'A British comedy group', 'A snake', 'A city', 'A scientist'],
      ['Guido van Rossum started implementing Python in?', '1989', '1979', '1999', '2005'],
      ['Python is which type of language?', 'High-level', 'Machine', 'Assembly', 'Low-level'],
      ['Python programs are run by an?', 'Interpreter', 'Assembler', 'Linker', 'Editor'],
      ['Python file extension is?', '.py', '.pt', '.java', '.txt'],
      ['Is Python free and open source?', 'Yes', 'No', 'Only for students', 'Only on Linux'],
      ['Python 2.0 was released in?', '2000', '1991', '2008', '2015'],
      ['Python 3.0 was released in?', '2008', '2000', '1994', '2020'],
      [
        'Which is a feature of Python?',
        'Easy to read',
        'Only for Windows',
        'No libraries',
        'Costly',
      ],
      ['Python is a ___ typed language.', 'Dynamically', 'Statically', 'Never', 'Manually'],
      [
        'Which is an advantage of Python?',
        'Simple syntax',
        'Very fast execution',
        'Lowest memory use',
        'No errors',
      ],
      [
        'Which is a disadvantage of Python?',
        'Slower than C',
        'Hard syntax',
        'No libraries',
        'Not free',
      ],
      [
        'Python supports which programming style?',
        'Object-oriented',
        'Only machine code',
        'Only markup',
        'Only query',
      ],
      ['Which function prints output?', 'print()', 'echo()', 'show()', 'write()'],
      ['Output of print("Hello")?', 'Hello', '"Hello"', 'hello', 'print'],
      ['Output of print(5+3)?', '8', '53', '5+3', 'Error'],
      ['Output of print("5+3")?', '5+3', '8', '53', 'Error'],
      [
        'Which is a correct first program?',
        'print("Hi")',
        'printf("Hi");',
        'echo "Hi"',
        'cout<<"Hi"',
      ],
      [
        'Python can be used for?',
        'Web development',
        'Only typing',
        'Only printing',
        'Only drawing',
      ],
      [
        'Python is multi-platform means?',
        'Runs on many operating systems',
        'Runs only on phones',
        'Has many prices',
        'Needs many computers',
      ],
      [
        'Which statement needs a semicolon at the end?',
        'None',
        'Every statement',
        'Only print',
        'Only input',
      ],
      ['IDLE is a?', 'Python editor', 'Database', 'Browser', 'Antivirus'],
      ['Which function takes keyboard input?', 'input()', 'scan()', 'cin()', 'get()'],
      ['Is Python case sensitive?', 'Yes', 'No', 'Only for numbers', 'Only in Windows'],
      ['Which of these is a Python library?', 'NumPy', 'Bootstrap', 'jQuery', 'Laravel'],
      ['Python code blocks are made using?', 'Indentation', 'Curly braces', 'Brackets', 'Tags'],
      ['Output of print("A","B")?', 'A B', 'AB', 'A,B', 'Error'],
      [
        "Which company or person is called Python's founder?",
        'Guido van Rossum',
        'Microsoft',
        'Google',
        'Bill Gates',
      ],
    ],
  };
  QUIZ.py_datatype = {
    name: 'Python: Data Types',
    desc: 'Numbers, strings, list, tuple, set, dict',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      ['Data type of 10?', 'int', 'float', 'str', 'bool'],
      ['Data type of 3.5?', 'float', 'int', 'str', 'complex'],
      ['Data type of "abc"?', 'str', 'int', 'list', 'char'],
      ['Data type of True?', 'bool', 'str', 'int', 'float'],
      ['Data type of 2+3j?', 'complex', 'float', 'int', 'str'],
      ['Data type of [1,2]?', 'list', 'tuple', 'set', 'dict'],
      ['Data type of (1,2)?', 'tuple', 'list', 'set', 'dict'],
      ['Data type of {1,2}?', 'set', 'list', 'tuple', 'dict'],
      ['Data type of {"a":1}?', 'dict', 'set', 'list', 'tuple'],
      ['Which function shows the data type?', 'type()', 'data()', 'kind()', 'id()'],
      ['Which is immutable?', 'tuple', 'list', 'set', 'dict'],
      ['Which does not allow duplicate values?', 'set', 'list', 'tuple', 'str'],
      ['Which stores key-value pairs?', 'dict', 'list', 'set', 'tuple'],
      ['List is written using?', '[ ]', '( )', '{ }', '< >'],
      ['Tuple is written using?', '( )', '[ ]', '< >', '" "'],
      ['Data type of "10"?', 'str', 'int', 'float', 'bool'],
      ['int(5.9) gives?', '5', '6', '5.9', 'Error'],
      ['float(4) gives?', '4.0', '4', '"4"', 'Error'],
      ['str(25) gives?', '"25"', '25', '25.0', 'Error'],
      ['int("7")+1 gives?', '8', '71', '"71"', 'Error'],
      ['Data type of None?', 'NoneType', 'int', 'str', 'bool'],
      ['Index of first item in a list?', '0', '1', '-1', '2'],
      ['"Python"[0] is?', 'P', 'y', 'n', 'Error'],
      ['"Python"[-1] is?', 'n', 'P', 'o', 'Error'],
      ['len("abc") gives?', '3', '2', '4', '0'],
      ['"ab"+"cd" gives?', 'abcd', 'ab cd', 'ab+cd', 'Error'],
      ['"ab"*2 gives?', 'abab', 'ab2', 'aabb', 'Error'],
      ['Which is a numeric data type?', 'int', 'str', 'list', 'dict'],
      ['Which is a sequence type?', 'list', 'int', 'bool', 'float'],
      ['bool(0) gives?', 'False', 'True', '0', 'None'],
    ],
  };
  QUIZ.py_variable = {
    name: 'Python: Variables and Comments',
    desc: 'Naming rules, values, comments',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      ['A variable is used to?', 'Store a value', 'Print only', 'Delete files', 'Draw shapes'],
      ['Which creates a variable?', 'x = 5', 'int x;', 'var x = 5', '5 = x'],
      ['Which is a valid variable name?', 'my_name', '2name', 'my-name', 'my name'],
      [
        'A variable name cannot start with?',
        'A number',
        'A letter',
        'An underscore',
        'A capital letter',
      ],
      ['Which is a valid name?', '_age', '9age', 'a@ge', 'for'],
      ['Are age and Age the same?', 'No', 'Yes', 'Sometimes', 'Only in print'],
      ['Which cannot be a variable name?', 'if', 'num', 'total', 'mark1'],
      ['Must we declare the type of a variable?', 'No', 'Yes', 'Only numbers', 'Only text'],
      ['x=5; x=8; print(x) shows?', '8', '5', '13', '58'],
      ['a,b=1,2; print(b) shows?', '2', '1', '12', '3'],
      ['a=b=c=10; print(c) shows?', '10', '0', '30', 'Error'],
      ['x=4; y=x; print(y) shows?', '4', 'x', 'y', 'Error'],
      [
        'Strings can be written using?',
        'Single or double quotes',
        'Only double quotes',
        'Only single quotes',
        'Brackets',
      ],
      ['Which symbol assigns a value?', '=', '==', ':', '->'],
      ['Which deletes a variable?', 'del', 'remove', 'delete', 'erase'],
      ['n="Ram"; print(n) shows?', 'Ram', 'n', '"Ram"', 'Error'],
      ['x=10; x=x+5; print(x) shows?', '15', '10', '5', '105'],
      ['Using an undefined variable gives?', 'NameError', 'TypeError', 'No output', '0'],
      ['x=5; x="Hi" is?', 'Allowed', 'Not allowed', 'A syntax error', 'A comment'],
      ['Which symbol starts a single-line comment?', '#', '//', '/*', '--'],
      [
        'Multi-line comments are written using?',
        'Triple quotes',
        '// //',
        '<!-- -->',
        '## only at end',
      ],
      ['Are comments executed?', 'No', 'Yes', 'Only once', 'Only in loops'],
      ['Comments are used to?', 'Explain code', 'Run code faster', 'Store data', 'Take input'],
      ['Which is a comment?', '# total marks', '// total marks', '** total marks', '$ total marks'],
      ['print(1) # print(2) shows?', '1', '2', '1 2', 'Error'],
      ['print("#") shows?', '#', 'Nothing', 'Error', 'A comment'],
      [
        'Which characters are allowed in names?',
        'Letters, digits, underscore',
        'Spaces',
        'Hyphen',
        'Symbols like @',
      ],
      ['Words reserved by Python are called?', 'Keywords', 'Variables', 'Comments', 'Strings'],
      ['Which is a keyword?', 'while', 'name', 'mark', 'value'],
      ['x=3; print("x") shows?', 'x', '3', '"x"', 'Error'],
    ],
  };
  QUIZ.py_operator = {
    name: 'Python: Operators',
    desc: 'Arithmetic, relational, logical and more',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      ['7+3 gives?', '10', '73', '4', '21'],
      ['10-4 gives?', '6', '14', '40', '4'],
      ['6*3 gives?', '18', '9', '63', '3'],
      ['10/2 gives?', '5.0', '5', '2', '0'],
      ['10//3 gives?', '3', '3.33', '1', '4'],
      ['10%3 gives?', '1', '3', '0', '7'],
      ['2**3 gives?', '8', '6', '5', '9'],
      ['Which operator checks equality?', '==', '=', '!=', ':='],
      ['Which means not equal?', '!=', '==', '><', '=!'],
      ['5>3 gives?', 'True', 'False', '5', '3'],
      ['5<3 gives?', 'False', 'True', '3', 'Error'],
      ['4>=4 gives?', 'True', 'False', '0', 'Error'],
      ['Which is a logical operator?', 'and', '&&', 'plus', 'with'],
      ['True and False gives?', 'False', 'True', 'None', 'Error'],
      ['True or False gives?', 'True', 'False', 'None', 'Error'],
      ['not True gives?', 'False', 'True', 'None', '0'],
      ['x+=2 means?', 'x=x+2', 'x=2', 'x==2', 'x=x*2'],
      ['x=10; x-=3 makes x?', '7', '13', '3', '30'],
      ['Which is an identity operator?', 'is', 'in', 'and', 'as'],
      ['Which is a membership operator?', 'in', 'is', 'or', 'if'],
      ['"a" in "cat" gives?', 'True', 'False', 'a', 'Error'],
      ['5 not in [1,2] gives?', 'True', 'False', '5', 'Error'],
      ['Which is a bitwise AND operator?', '&', 'and', '%', '#'],
      ['5 & 3 gives?', '1', '8', '7', '2'],
      ['5 | 3 gives?', '7', '1', '8', '15'],
      ['2+3*4 gives?', '14', '20', '24', '9'],
      ['(2+3)*4 gives?', '20', '14', '24', '9'],
      ['% operator gives?', 'Remainder', 'Quotient', 'Percentage', 'Power'],
      ['** operator is used for?', 'Power', 'Multiply twice only', 'Comment', 'Divide'],
      ['// operator is?', 'Floor division', 'Comment', 'Power', 'Remainder'],
    ],
  };
  QUIZ.py_decision = {
    name: 'Python: Decision Making',
    desc: 'if, if-else, elif, nested if',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      ['Which is a decision making statement?', 'if', 'for', 'def', 'import'],
      ['else if is written in Python as?', 'elif', 'elseif', 'else if', 'elsif'],
      ['An if condition line ends with?', ':', ';', '.', '{'],
      ['The if block is identified by?', 'Indentation', 'Braces', 'Semicolon', 'end'],
      ['When does the if block run?', 'Condition is True', 'Condition is False', 'Always', 'Never'],
      [
        'When does the else block run?',
        'Condition is False',
        'Condition is True',
        'Always',
        'Before if',
      ],
      ['x=5; if x>3: print("A") shows?', 'A', 'Nothing', 'Error', '5'],
      ['x=2; if x>3: print("A") shows?', 'Nothing', 'A', 'Error', '2'],
      ['n=4; print("Even" if n%2==0 else "Odd")', 'Even', 'Odd', '4', 'Error'],
      ['n=7; print("Even" if n%2==0 else "Odd")', 'Odd', 'Even', '7', 'Error'],
      ['Can if be used without else?', 'Yes', 'No', 'Only once', 'Only in loops'],
      ['How many elif blocks are allowed?', 'Any number', 'Only one', 'Only two', 'None'],
      ['How many else blocks can one if have?', 'One', 'Two', 'Three', 'Any number'],
      ['An if inside another if is called?', 'Nested if', 'Double loop', 'Function', 'Class'],
      ['Which checks x equals 10?', 'if x == 10:', 'if x = 10:', 'if x equals 10:', 'if (x := )'],
      ['m=40; "Pass" if m>=35 else "Fail" gives?', 'Pass', 'Fail', '40', '35'],
      ['m=20; "Pass" if m>=35 else "Fail" gives?', 'Fail', 'Pass', '20', '35'],
      ['if 0: print("Hi") shows?', 'Nothing', 'Hi', '0', 'Error'],
      ['if 1: print("Hi") shows?', 'Hi', 'Nothing', '1', 'Error'],
      ['Which checks a number is positive?', 'n > 0', 'n < 0', 'n == 0', 'n = 0'],
      ['Which checks a number is even?', 'n % 2 == 0', 'n / 2 == 0', 'n % 2 == 1', 'n // 2 == 0'],
      ['age=18; age>=18 gives?', 'True', 'False', '18', 'Error'],
      ['Empty string in an if is treated as?', 'False', 'True', 'Error', 'None of the code runs'],
      ['pass statement is used to?', 'Do nothing', 'Stop the program', 'Skip a loop', 'Print'],
      ['x=0; if x>0: "P" elif x<0: "N" else: ?', 'Zero', 'P', 'N', 'Error'],
      ['Which keyword comes first?', 'if', 'elif', 'else', 'then'],
      ['Is then needed after if?', 'No', 'Yes', 'Only with else', 'Only with elif'],
      ['To check two conditions both True use?', 'and', 'or', 'not', 'in'],
      ['To check any one condition True use?', 'or', 'and', 'not', 'is'],
      ['a=5; b=9; print(a if a>b else b)', '9', '5', '14', 'True'],
    ],
  };
  delete QUIZ.python;
})();

// ===== PYTHON COURSE: topics 14-18 =====
(function () {
  QUIZ.py_tkinter = {
    name: 'Python: Tkinter',
    desc: 'Basic concept questions',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      [
        'Tkinter is used to create?',
        'GUI applications',
        'Databases',
        'Web servers',
        'Operating systems',
      ],
      [
        'Which imports Tkinter?',
        'from tkinter import *',
        'import gui',
        'include tkinter',
        'using tkinter',
      ],
      ['Which creates the main window?', 'Tk()', 'Window()', 'Frame()', 'Main()'],
      ['Which keeps the window open?', 'mainloop()', 'loop()', 'run()', 'open()'],
      ['Which widget shows text?', 'Label', 'Entry', 'Button', 'Scale'],
      ['Which widget takes one line of input?', 'Entry', 'Label', 'Canvas', 'Menu'],
      ['Which widget is clicked to do an action?', 'Button', 'Label', 'Message', 'Frame'],
      ['Which widget takes many lines of text?', 'Text', 'Entry', 'Label', 'Spinbox'],
      ['Which widget allows multiple choices?', 'Checkbutton', 'Radiobutton', 'Entry', 'Label'],
      [
        'Which widget allows only one choice in a group?',
        'Radiobutton',
        'Checkbutton',
        'Button',
        'Text',
      ],
      ['Which widget shows a list of items?', 'Listbox', 'Label', 'Entry', 'Scale'],
      ['Which widget is used for drawing shapes?', 'Canvas', 'Frame', 'Menu', 'Entry'],
      ['Which widget groups other widgets?', 'Frame', 'Button', 'Scale', 'Entry'],
      ['Which widget creates a menu bar?', 'Menu', 'List', 'Label', 'Bar'],
      ['Which widget is a slider?', 'Scale', 'Canvas', 'Text', 'Message'],
      [
        'Which are geometry managers?',
        'pack, grid, place',
        'add, set, put',
        'row, col, cell',
        'top, left, right',
      ],
      ['Which method uses rows and columns?', 'grid()', 'pack()', 'place()', 'table()'],
      ['Which method uses x and y positions?', 'place()', 'pack()', 'grid()', 'move()'],
      ['Which method packs widgets in blocks?', 'pack()', 'grid()', 'place()', 'box()'],
      ['Which sets the window size?', 'geometry()', 'size()', 'area()', 'width()'],
      ['Which sets the window title?', 'title()', 'name()', 'heading()', 'caption()'],
      ['Correct size string is?', '"400x250"', '"400*250"', '"400,250"', '"400-250"'],
      ['fg option sets?', 'Text color', 'Background color', 'Font size', 'Width'],
      ['bg option sets?', 'Background color', 'Text color', 'Border', 'Height'],
      ['Which option runs a function on button click?', 'command', 'action', 'click', 'run'],
      ['side=LEFT is used with?', 'pack()', 'grid()', 'place()', 'title()'],
      ['row and column are used with?', 'grid()', 'pack()', 'place()', 'geometry()'],
      ['Which gets the value typed in an Entry?', 'get()', 'read()', 'input()', 'value()'],
      ['Which module shows popup messages?', 'messagebox', 'popup', 'alertbox', 'dialogue'],
      [
        'GUI stands for?',
        'Graphical User Interface',
        'General User Input',
        'Graph Unit Index',
        'Global User Internet',
      ],
    ],
  };
  QUIZ.py_numpy = {
    name: 'Python: NumPy',
    desc: 'Basic concept questions',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      ['NumPy stands for?', 'Numerical Python', 'Number Program', 'New Python', 'Numeric Page'],
      [
        'NumPy is mainly used for?',
        'Working with arrays',
        'Web design',
        'Creating windows',
        'Sending mail',
      ],
      [
        'Common way to import NumPy?',
        'import numpy as np',
        'include numpy',
        'import np as numpy',
        'using numpy',
      ],
      ['NumPy array type is called?', 'ndarray', 'list', 'narray', 'table'],
      ['Which creates an array?', 'np.array()', 'np.list()', 'np.make()', 'np.new()'],
      ['Which shows the NumPy version?', 'np.__version__', 'np.version()', 'np.ver', 'np.info'],
      ['np.array(42) is a?', '0-D array', '1-D array', '2-D array', '3-D array'],
      ['np.array([1,2,3]) is a?', '1-D array', '0-D array', '2-D array', '3-D array'],
      ['np.array([[1,2],[3,4]]) is a?', '2-D array', '1-D array', '0-D array', '4-D array'],
      ['Which gives number of dimensions?', 'ndim', 'size', 'dims()', 'len'],
      ['Which gives rows and columns?', 'shape', 'ndim', 'dtype', 'count'],
      ['Which gives the data type of an array?', 'dtype', 'type_of', 'ndim', 'kind()'],
      ['Which changes the shape?', 'reshape()', 'resize_to()', 'change()', 'form()'],
      ['a=np.array([1,2,3]); a[0] is?', '1', '2', '3', '0'],
      ['a=np.array([1,2,3,4]); a[2]+a[3] is?', '7', '5', '3', '34'],
      ['a=np.array([1,2,3,4,5]); a[1:4] is?', '[2 3 4]', '[1 2 3 4]', '[2 3 4 5]', '[1 2 3]'],
      ['a[-1] gives?', 'Last element', 'First element', 'Error', 'Length'],
      ['Which joins arrays?', 'concatenate()', 'add_all()', 'merge()', 'link()'],
      ['Which splits an array?', 'array_split()', 'cut()', 'divide_array()', 'break()'],
      ['Which sorts an array?', 'sort()', 'order()', 'arrange_up()', 'rank()'],
      ['Which searches in an array?', 'where()', 'find_at()', 'seek()', 'look()'],
      ['np.zeros(3) creates?', 'Three zeros', 'Number 3', 'Three ones', 'Empty list'],
      ['np.ones(2) creates?', 'Two ones', 'Two zeros', 'Number 2', 'One two'],
      ['np.arange(4) gives?', '[0 1 2 3]', '[1 2 3 4]', '[0 4]', '[4]'],
      ['np.sum([1,2,3]) is?', '6', '3', '123', '5'],
      ['np.max([4,9,2]) is?', '9', '4', '2', '15'],
      ['np.mean([2,4,6]) is?', '4.0', '12', '6', '2'],
      ['np.array([1,2])*2 is?', '[2 4]', '[1 2 1 2]', '[3 4]', 'Error'],
      ['Array indexing starts at?', '0', '1', '-1', '2'],
      ['ndmin sets?', 'Minimum dimensions', 'Minimum value', 'Array name', 'Data type'],
    ],
  };
  QUIZ.py_exception = {
    name: 'Python: Exception and File Handling',
    desc: 'Basic concept questions',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      ['An exception is?', 'An error while running', 'A comment', 'A variable', 'A loop'],
      ['Which block holds risky code?', 'try', 'except', 'finally', 'else'],
      ['Which block handles the error?', 'except', 'try', 'def', 'pass'],
      ['Which block always runs?', 'finally', 'except', 'else', 'try'],
      ['else in try runs when?', 'No error occurs', 'An error occurs', 'Always', 'Never'],
      ['Which keyword throws an exception?', 'raise', 'throw', 'error', 'send'],
      ['10/0 gives?', 'ZeroDivisionError', 'TypeError', 'ValueError', 'NameError'],
      ['int("abc") gives?', 'ValueError', 'NameError', 'IndexError', 'KeyError'],
      ['"a"+1 gives?', 'TypeError', 'ValueError', 'KeyError', 'IOError'],
      ['Wrong list index gives?', 'IndexError', 'KeyError', 'NameError', 'ValueError'],
      ['Missing dictionary key gives?', 'KeyError', 'IndexError', 'TypeError', 'FileError'],
      [
        'Opening a missing file to read gives?',
        'FileNotFoundError',
        'NameError',
        'ValueError',
        'SyntaxError',
      ],
      ['Can one try have many except blocks?', 'Yes', 'No', 'Only two', 'Only with finally'],
      ['Which opens a file?', 'open()', 'file()', 'read()', 'start()'],
      ['Which closes a file?', 'close()', 'end()', 'stop()', 'exit()'],
      ['Mode "r" means?', 'Read', 'Write', 'Append', 'Remove'],
      ['Mode "w" means?', 'Write', 'Read', 'Wait', 'Rename'],
      ['Mode "a" means?', 'Append', 'All', 'Add new folder', 'Read'],
      ['Mode "x" means?', 'Create a new file', 'Delete', 'Exit', 'Read'],
      ['Mode "b" is for?', 'Binary files', 'Big files', 'Backup', 'Blank files'],
      ['Default file mode is?', 'r', 'w', 'a', 'x'],
      ['Which reads the whole file?', 'read()', 'readline()', 'get()', 'scan()'],
      ['Which reads one line?', 'readline()', 'read()', 'line()', 'next_line()'],
      ['Which reads all lines as a list?', 'readlines()', 'readline()', 'listlines()', 'lines()'],
      ['Which writes text to a file?', 'write()', 'print_file()', 'put()', 'insert()'],
      [
        'Opening with "w" on an old file will?',
        'Overwrite it',
        'Add at end',
        'Give an error',
        'Only read it',
      ],
      ['Which closes a file automatically?', 'with', 'for', 'def', 'try'],
      ['Which module can delete a file?', 'os', 'math', 're', 'time'],
      ['Which function deletes a file?', 'os.remove()', 'os.cut()', 'os.clear()', 'file.drop()'],
      [
        'Which function checks a file exists?',
        'os.path.exists()',
        'os.find()',
        'file.has()',
        'os.check()',
      ],
    ],
  };
  QUIZ.py_datetime = {
    name: 'Python: Date and Time',
    desc: 'Basic concept questions',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      ['Which module handles dates?', 'datetime', 'calendarx', 'dates', 'clock'],
      [
        'Which gives current date and time?',
        'datetime.now()',
        'datetime.get()',
        'date.time()',
        'now.date',
      ],
      [
        "Which gives only today's date?",
        'date.today()',
        'date.now_day()',
        'today.date()',
        'date.current()',
      ],
      [
        'time.time() returns?',
        'Seconds since 1970',
        "Today's date",
        'Current year',
        'Minutes today',
      ],
      ['now.year gives?', 'Year', 'Month', 'Day', 'Hour'],
      ['now.month gives?', 'Month number', 'Month name', 'Day', 'Minute'],
      ['now.day gives?', 'Day of month', 'Weekday name', 'Year', 'Second'],
      ['now.hour gives?', 'Hour', 'Minute', 'Date', 'Month'],
      ['now.minute gives?', 'Minute', 'Month', 'Second', 'Hour'],
      ['now.second gives?', 'Second', 'Minute', 'Microsecond', 'Day'],
      ['now.date() returns?', 'Date part', 'Time part', 'Year only', 'Text'],
      ['now.time() returns?', 'Time part', 'Date part', 'Seconds only', 'Year'],
      ['Which formats a date as text?', 'strftime()', 'format_date()', 'strdate()', 'totext()'],
      ['%Y means?', 'Full year', 'Short year', 'Month', 'Day'],
      ['%y means?', 'Short year', 'Full year', 'Weekday', 'Hour'],
      ['%B means?', 'Full month name', 'Short month name', 'Weekday', 'Minute'],
      ['%b means?', 'Short month name', 'Full month name', 'Year', 'Second'],
      ['%A means?', 'Full weekday name', 'Month name', 'AM or PM', 'Year'],
      ['%a means?', 'Short weekday name', 'AM or PM', 'Short month', 'Year'],
      ['%m means?', 'Month number', 'Minute', 'Month name', 'Microsecond'],
      ['%M means?', 'Minute', 'Month', 'Weekday', 'Year'],
      ['%d means?', 'Day of month', 'Weekday name', 'Date and time', 'Decade'],
      ['%H means?', 'Hour (24-hour)', 'Hour name', 'Day', 'Month'],
      ['%S means?', 'Second', 'Short year', 'Sunday', 'Month'],
      ['%p means?', 'AM or PM', 'Percent', 'Month', 'Day'],
      ['datetime.datetime(2020,5,17) creates?', 'A date object', 'A string', 'A list', 'An error'],
      ['In datetime(2020,5,17), 5 is?', 'Month', 'Day', 'Hour', 'Week'],
      ['June 2018 date, strftime("%B") gives?', 'June', 'Jun', '06', 'Friday'],
      ['June 2018 date, strftime("%b") gives?', 'Jun', 'June', '6', 'JUNE'],
      ['Which shows the type of now?', 'type(now)', 'now.kind()', 'typeof now', 'now.type'],
    ],
  };
  QUIZ.py_regex = {
    name: 'Python: Regular Expression',
    desc: 'Basic concept questions',
    color: '#1e3a8a',
    color2: '#3b82f6',
    ink: '#ffffff',
    tag: 'PY',
    q: [
      [
        'RegEx stands for?',
        'Regular Expression',
        'Register Exit',
        'Regular Export',
        'Real Extension',
      ],
      [
        'RegEx is used to?',
        'Search text patterns',
        'Draw graphics',
        'Create windows',
        'Do maths only',
      ],
      ['Which module is used?', 're', 'regex_py', 'rx', 'string_re'],
      ['Which imports it?', 'import re', 'include re', 'using re', 'from regex'],
      ['Which returns all matches as a list?', 'findall()', 'search()', 'sub()', 'span()'],
      ['Which returns the first match object?', 'search()', 'findall()', 'split()', 'string'],
      ['Which breaks a string at matches?', 'split()', 'sub()', 'cut()', 'search()'],
      ['Which replaces matches?', 'sub()', 'replace_all()', 'swap()', 'findall()'],
      ['search() with no match returns?', 'None', '0', 'Empty list', 'Error'],
      ['findall() with no match returns?', 'Empty list', 'None', 'False', 'Error'],
      ['^ means?', 'Starts with', 'Ends with', 'Not found', 'Power'],
      ['$ means?', 'Ends with', 'Starts with', 'Money', 'Any digit'],
      ['* means?', 'Zero or more', 'One or more', 'Exactly one', 'Multiply'],
      ['+ means?', 'One or more', 'Zero or more', 'Add text', 'Exactly two'],
      ['? means?', 'Zero or one', 'A question', 'One or more', 'Any space'],
      ['. matches?', 'Any one character', 'Only a dot', 'A space only', 'A digit only'],
      ['\\d matches?', 'A digit', 'A letter only', 'A space', 'A dot'],
      ['\\D matches?', 'A non-digit', 'A digit', 'A date', 'A dash'],
      ['\\s matches?', 'White space', 'A letter s', 'A symbol', 'A digit'],
      ['\\S matches?', 'Non-space character', 'Space', 'Capital S only', 'Sentence'],
      ['\\w matches?', 'Word character', 'White space', 'Whole line', 'Web link'],
      ['\\b matches at?', 'Word boundary', 'Backspace only', 'Blank line', 'Bold text'],
      ['[abc] matches?', 'a, b or c', 'Only abc together', 'Not a, b, c', 'Any letter'],
      ['{3} means?', 'Exactly 3 times', '3 or more', 'Set of 3 words', 'Group 3'],
      ['span() returns?', 'Start and end positions', 'Matched word', 'Full string', 'Length'],
      ['group() returns?', 'Matched part', 'Positions', 'All text', 'Group count'],
      ['.string returns?', 'The searched string', 'Matched part', 'Pattern', 'Position'],
      ['x.start() gives?', 'Starting position', 'First word', 'Start of file', 'Line number'],
      ['re.sub("a","o","cat") gives?', 'cot', 'cat', 'coat', 'o'],
      ['re.findall("a","banana") has how many items?', '3', '2', '1', '6'],
    ],
  };
})();

// ===== C: 30 questions per topic =====
(function () {
  [].push.apply(QUIZ.c_basic.q, [
    ['C was developed in which year?', '1972', '1991', '1965', '1985'],
    ['C is a ___ level language.', 'Middle', 'Machine only', 'Query', 'Markup'],
    ['C source file extension is?', '.c', '.cpp', '.java', '.py'],
    ['Which converts C code to machine code?', 'Compiler', 'Browser', 'Editor', 'Loader only'],
    ['Every C program must have?', 'main()', 'printf()', 'scanf()', 'clrscr()'],
    ['Which prints output?', 'printf()', 'scanf()', 'print()', 'cout'],
    ['Which reads input?', 'scanf()', 'printf()', 'gets_num()', 'cin'],
    ['Is C case sensitive?', 'Yes', 'No', 'Only in strings', 'Only keywords'],
    ['New line character is?', '\\n', '\\t', '\\b', '/n'],
    ['Tab character is?', '\\t', '\\n', '\\a', '/t'],
    ['A block of code is written inside?', '{ }', '( )', '[ ]', '< >'],
    ['Multi-line comment is?', '/* */', '// //', '<!-- -->', '# #'],
    ['Which is a keyword?', 'return', 'total', 'name', 'area'],
    ['return 0 in main means?', 'Successful end', 'Error', 'Repeat', 'No value printed'],
    [
      'C follows which approach?',
      'Procedure oriented',
      'Object oriented',
      'Markup based',
      'Query based',
    ],
    ['#include is a?', 'Preprocessor directive', 'Loop', 'Variable', 'Function call'],
    [
      'stdio means?',
      'Standard input output',
      'Start disk input',
      'Standard integer option',
      'Static input only',
    ],
    [
      'Error found during compile is often a?',
      'Syntax error',
      'Power error',
      'Network error',
      'Disk error',
    ],
  ]);
  [].push.apply(QUIZ.c_datatype.q, [
    ['Which is used for decimal numbers?', 'float', 'int', 'char', 'void'],
    ['Keyword for a character type?', 'char', 'string', 'chr', 'letter'],
    ['Which holds the biggest range?', 'double', 'float', 'char', 'short'],
    ['Size of char is?', '1 byte', '2 bytes', '4 bytes', '8 bytes'],
    ['Usual size of float?', '4 bytes', '1 byte', '2 bytes', '16 bytes'],
    ['Usual size of double?', '8 bytes', '2 bytes', '4 bytes', '1 byte'],
    ['Which operator gives the size of a type?', 'sizeof', 'size', 'length', 'typeof'],
    ['int is a ___ data type.', 'Basic', 'Derived', 'User-defined', 'Empty'],
    ['Array is a ___ data type.', 'Derived', 'Basic', 'Void', 'Constant'],
    ['struct is a ___ data type.', 'User-defined', 'Basic', 'Void', 'Numeric only'],
    ['Which is a character constant?', "'A'", '"A"', 'A', '65.0'],
    ['Which is a float constant?', '3.14', '314', "'3'", '"3.14"'],
    ['Which is an integer constant?', '100', '1.00', "'1'", '"100"'],
    ['Format specifier for int?', '%d', '%f', '%c', '%s'],
    ['Format specifier for char?', '%c', '%d', '%s', '%f'],
    ['long is used to?', 'Store larger integers', 'Store text', 'Store nothing', 'Make loops'],
    ["ASCII value of 'A' is?", '65', '97', '48', '1'],
    ['Converting one type to another is?', 'Type casting', 'Looping', 'Linking', 'Compiling'],
  ]);
  [].push.apply(QUIZ.c_variable.q, [
    ["A variable's value can be?", 'Changed', 'Never changed', 'Only printed', 'Only deleted'],
    ['Which is invalid?', '2total', 'total2', '_total', 'total_2'],
    ['Which keyword makes a value fixed?', 'const', 'fixed', 'static only', 'final'],
    [
      'Giving a first value is called?',
      'Initialization',
      'Compilation',
      'Declaration only',
      'Iteration',
    ],
    ['Which declares two integers?', 'int a, b;', 'int a b;', 'int a; b', 'a, b int;'],
    ['A variable declared inside a function is?', 'Local', 'Global', 'External file', 'Constant'],
    ['A variable declared outside all functions is?', 'Global', 'Local', 'Temporary', 'Private'],
    ['Which keeps its value between calls?', 'static', 'auto', 'register only', 'const'],
    ['Default storage class of a local variable?', 'auto', 'static', 'extern', 'global'],
    ['Which refers to a variable defined elsewhere?', 'extern', 'auto', 'const', 'import'],
    ['register suggests storing in?', 'CPU register', 'Hard disk', 'Printer', 'Screen'],
    ['#define is used to create a?', 'Symbolic constant', 'Loop', 'Array', 'Function call'],
    ['Space allowed in a variable name?', 'No', 'Yes', 'Only one', 'Only at end'],
    ['Can a keyword be a variable name?', 'No', 'Yes', 'Only int', 'Only in main'],
    ['Uninitialized local variable holds?', 'Garbage value', '0 always', '1', 'NULL always'],
    ['int x = 5; x = 9; x is?', '9', '5', '14', '59'],
    ['= is used for?', 'Assignment', 'Comparison', 'Addition', 'Ending'],
    ['Each variable has a name, type and?', 'Value', 'Colour', 'Font', 'Menu'],
  ]);
  [].push.apply(QUIZ.c_operator.q, [
    ['7 / 2 in integers gives?', '3', '3.5', '4', '1'],
    ['7 % 2 gives?', '1', '3', '0', '2'],
    ['Which checks equality?', '==', '=', '!=', '=>'],
    ['Not equal operator is?', '!=', '<>', '=!', '~='],
    ['Logical AND is?', '&&', '&', '||', '!'],
    ['Logical NOT is?', '!', '~~', 'not', '^'],
    ['++ does what?', 'Adds 1', 'Subtracts 1', 'Adds 2', 'Doubles'],
    ['-- does what?', 'Subtracts 1', 'Adds 1', 'Makes negative', 'Comments'],
    ['a=5; b=a++; b is?', '5', '6', '4', '0'],
    ['a=5; b=++a; b is?', '6', '5', '7', '4'],
    ['a += 3 means?', 'a = a + 3', 'a = 3', 'a == 3', 'a = a * 3'],
    ['Conditional operator is?', '?:', '::', '->', '??'],
    ['Which is a bitwise OR?', '|', '||', '!', '+'],
    ['<< means?', 'Left shift', 'Less than', 'Input', 'Right shift'],
    ['2 + 3 * 4 is?', '14', '20', '9', '24'],
    ['(2 + 3) * 4 is?', '20', '14', '24', '11'],
    ['5 > 3 gives?', '1', '0', '5', '3'],
    ['Which is a unary operator?', '++', '*=', '&&', '%'],
  ]);
  [].push.apply(QUIZ.c_if.q, [
    ['Which checks a condition?', 'if', 'for only', 'int', 'return'],
    ['Which is a multi-way selection?', 'switch', 'goto', 'sizeof', 'typedef'],
    ['Each case in switch usually ends with?', 'break', 'stop', 'exit case', 'end'],
    ['Which runs when no case matches?', 'default', 'else', 'otherwise', 'final'],
    ['Which is an entry controlled loop?', 'while', 'do-while', 'goto', 'switch'],
    ['Which is an exit controlled loop?', 'do-while', 'for', 'while', 'if'],
    ['for loop has how many expressions?', '3', '1', '2', '4'],
    ['Which exits a loop?', 'break', 'continue', 'skip', 'pause'],
    ['Which skips to the next round?', 'continue', 'break', 'return', 'default'],
    ['Which jumps to a label?', 'goto', 'jump', 'move', 'go'],
    ['do-while ends with?', ';', ':', '.', '{'],
    ['A loop inside a loop is?', 'Nested loop', 'Double if', 'Recursion', 'Union'],
    ['for(;;) is a?', 'Infinite loop', 'Syntax error', 'Empty program', 'Single run'],
    ['An if inside an if is?', 'Nested if', 'Loop if', 'Switch', 'Ladder loop'],
    ['if(0) block will?', 'Not run', 'Run once', 'Run always', 'Give error'],
    ['for(i=0;i<5;i++) runs how many times?', '5', '4', '6', '0'],
    ['while(i<3) with i=3 runs?', '0 times', '1 time', '3 times', 'Forever'],
    ['switch cases must be?', 'Constants', 'Variables', 'Floats', 'Strings'],
  ]);
  [].push.apply(QUIZ.c_array.q, [
    [
      'Array elements are stored in?',
      'Continuous memory',
      'Random files',
      'Registers only',
      'Separate programs',
    ],
    ['Which declares an array?', 'int a[5];', 'int a(5);', 'int a{5};', 'array a 5;'],
    ['Last index of a[5] is?', '4', '5', '6', '1'],
    ['First element of a is?', 'a[0]', 'a[1]', 'a(0)', 'a.first'],
    ['int a[]={1,2,3}; size is?', '3', '2', '4', '0'],
    ['a={10,20,30}; a[1] is?', '20', '10', '30', '1'],
    ['Array with rows and columns is?', 'Two dimensional', 'One dimensional', 'Pointer', 'Union'],
    ['Which loop is commonly used with arrays?', 'for', 'switch', 'goto', 'if'],
    ['A string in C is an array of?', 'char', 'int', 'float', 'double'],
    ['A string ends with?', '\\0', '\\n', '.', ';'],
    ['Which finds string length?', 'strlen()', 'strcpy()', 'strcat()', 'strsize()'],
    ['Which copies a string?', 'strcpy()', 'strlen()', 'strcmp()', 'strcopy_all()'],
    ['Which joins strings?', 'strcat()', 'strjoin()', 'stradd()', 'strcmp()'],
    ['Which compares strings?', 'strcmp()', 'strequal()', 'strlen()', 'strcat()'],
    ['Header file for string functions?', 'string.h', 'stdio.h', 'math.h', 'text.h'],
    ['strlen("cat") gives?', '3', '4', '2', '0'],
    ['char s[]="hi"; bytes used?', '3', '2', '1', '4'],
    ['strcmp of equal strings gives?', '0', '1', '-1', '2'],
  ]);
  [].push.apply(QUIZ.c_function.q, [
    ['A function is used to?', 'Reuse code', 'Store files', 'Draw menus', 'Delete variables'],
    ['Which part has the function body?', 'Definition', 'Declaration', 'Call', 'Header file name'],
    ['Values passed in a call are?', 'Actual arguments', 'Formal arguments', 'Keywords', 'Labels'],
    [
      'Variables in the definition header are?',
      'Formal parameters',
      'Actual arguments',
      'Globals',
      'Constants',
    ],
    ['Which sends a value back?', 'return', 'send', 'back', 'output'],
    ['A function calling itself is?', 'Recursion', 'Looping', 'Casting', 'Linking'],
    ['Recursion needs a?', 'Base condition', 'Global array', 'Header file', 'Union'],
    ['Call by reference uses?', 'Pointers', 'Strings only', 'Macros', 'Unions'],
    [
      'Which can change the original variable?',
      'Call by reference',
      'Call by value',
      'Both never',
      'Declaration',
    ],
    ['How many values can return give directly?', 'One', 'Two', 'Three', 'Any number'],
    ['Default start function?', 'main()', 'start()', 'begin()', 'init()'],
    ['sqrt() is a ___ function.', 'Library', 'User-defined', 'Recursive only', 'Empty'],
    ['A function you write is?', 'User-defined', 'Library', 'Built-in', 'Keyword'],
    ['Function declaration ends with?', ';', ':', '{', '.'],
    ['void show() returns?', 'Nothing', 'int', 'char', 'float'],
    ['int add(int,int) returns?', 'int', 'void', 'char', 'Two values'],
    ['Factorial is often solved by?', 'Recursion', 'Unions', 'Enum', 'Macros only'],
    ['Function names must be?', 'Valid identifiers', 'Keywords', 'Numbers', 'Strings'],
  ]);
  [].push.apply(QUIZ.c_pointer.q, [
    ['Pointer declaration uses?', '*', '&', '#', '@'],
    ['Address of x is written?', '&x', '*x', '#x', 'x&'],
    ['int x=5,*p=&x; *p is?', '5', 'Address of x', '0', 'p'],
    ['int x=5,*p=&x; *p=8; x is?', '8', '5', '13', '0'],
    [
      'A pointer that points to nothing is?',
      'NULL pointer',
      'Void loop',
      'Zero array',
      'Empty struct',
    ],
    ['Format specifier for an address?', '%p', '%a', '%x only', '%s'],
    [
      'int *p; p can store?',
      'Address of an int',
      'A string',
      'A float value',
      'A function name only',
    ],
    ['Pointer to a pointer is written?', 'int **p', 'int &&p', 'int p**', 'int ^p'],
    [
      'Array name acts like?',
      'Address of first element',
      'Last element',
      'Array size',
      'A constant 0',
    ],
    ['*(a+1) is same as?', 'a[1]', 'a[0]', 'a+1', '&a'],
    ['p++ on an int pointer moves to?', 'Next int', 'Next byte only', 'Previous int', 'Same place'],
    ['void pointer can point to?', 'Any data type', 'Only int', 'Only char', 'Nothing'],
    ['malloc() is used to?', 'Allocate memory', 'Free memory', 'Print', 'Copy text'],
    ['free() is used to?', 'Release memory', 'Allocate memory', 'Clear screen', 'End program'],
    ['Header for malloc()?', 'stdlib.h', 'stdio.h', 'math.h', 'string.h'],
    [
      'Uninitialized pointer is called?',
      'Wild pointer',
      'NULL pointer',
      'Far loop',
      'Safe pointer',
    ],
    [
      'Freed memory still pointed to is?',
      'Dangling pointer',
      'NULL array',
      'Void struct',
      'Static pointer',
    ],
    ['Swap by function needs?', 'Pointers', 'Macros', 'Enum', 'Unions'],
    ['& operator is called?', 'Address-of', 'Value-of', 'Modulus', 'Arrow'],
  ]);
  [].push.apply(QUIZ.c_struct.q, [
    ['Structure definition ends with?', ';', ':', '.', ','],
    ['Members of a structure can be?', 'Different types', 'Only int', 'Only char', 'Only one'],
    [
      'Which declares a structure variable?',
      'struct student s;',
      'student struct;',
      'new student s;',
      's struct new',
    ],
    [
      'In a structure, each member has?',
      'Separate memory',
      'Shared memory',
      'No memory',
      'Disk memory',
    ],
    ['Keyword for a union?', 'union', 'unite', 'join', 'merge'],
    ['Union size equals?', 'Largest member', 'Sum of members', 'Smallest member', 'Always 4'],
    ['Arrow operator is?', '->', '=>', '.>', '::'],
    ['Array of structures stores?', 'Many records', 'One value', 'Only names', 'Addresses only'],
    ['Structure inside a structure is?', 'Nested structure', 'Union', 'Recursion', 'Enum'],
    ['Header file for maths?', 'math.h', 'stdio.h', 'string.h', 'calc.h'],
    ['sqrt(25) gives?', '5', '625', '12.5', '50'],
    ['pow(2,3) gives?', '8', '6', '9', '5'],
    ['ceil(4.2) gives?', '5', '4', '4.5', '2'],
    ['floor(4.8) gives?', '4', '5', '4.5', '8'],
    ['abs(-7) gives?', '7', '-7', '0', '1'],
    ['fabs() works with?', 'Decimal numbers', 'Strings', 'Characters only', 'Structures'],
  ]);
  [].push.apply(QUIZ.c_enum.q, [
    ['Keyword to create an enumeration?', 'enum', 'number', 'list', 'series'],
    ['enum values are?', 'Integer constants', 'Strings', 'Floats', 'Pointers'],
    ['First enum value by default?', '0', '1', '-1', '10'],
    ['enum {A,B,C}; C is?', '2', '3', '1', '0'],
    ['enum {A=5,B}; B is?', '6', '5', '1', '0'],
    ['Enum names are separated by?', ',', ';', ':', '.'],
    ['typedef gives a type?', 'New name', 'New size', 'New value', 'New file'],
    ['Which opens a file?', 'fopen()', 'open_file()', 'fstart()', 'fileopen()'],
    ['Which closes a file?', 'fclose()', 'fend()', 'close_all()', 'fstop()'],
    ['File mode "r" means?', 'Read', 'Write', 'Remove', 'Rename'],
    ['File mode "w" means?', 'Write', 'Read', 'Wait', 'Watch'],
    ['File mode "a" means?', 'Append', 'All', 'Array', 'Audit'],
    ['File pointer type is?', 'FILE *', 'file &', 'int file', 'FPTR'],
    ['Which writes text to a file?', 'fprintf()', 'fscanf()', 'printf_f()', 'fput_all()'],
    ['Which reads from a file?', 'fscanf()', 'fprintf()', 'fwrite()', 'fclose()'],
    ['EOF means?', 'End of file', 'Error of function', 'Each output field', 'End of float'],
  ]);
})();

// C++ questions, topic wise. Format: question@answer@wrong@wrong@wrong (line starting with = is a new topic)
var CPP_KEYS = [];
String.raw`
=Introduction and Program Structure
Who developed C++?@Bjarne Stroustrup@Dennis Ritchie@James Gosling@Ken Thompson
C++ was first called?@C with Classes@C Plus@New C@Objective C
Which header file is needed for cin and cout?@iostream@stdio.h@conio.h@string
Program execution starts from?@main()@#include@cout@namespace
#include is a?@Preprocessor directive@Function@Variable@Loop
=Tokens and Character Set
The smallest unit of a C++ program is called?@Token@Statement@Function@Block
Which is a keyword?@class@total@sum@marks
Which is a valid identifier?@_total@2total@total marks@int
A value that cannot change is called?@Constant@Variable@Identifier@Operator
Which is part of the C++ character set?@Letters, digits and special symbols@Only letters@Only digits@Only keywords
=Data Types
Which data type stores a whole number?@int@float@char@bool
Which data type stores true or false?@bool@int@char@void
Which is a derived data type?@Array@int@char@float
Which is a user-defined data type?@class@int@double@bool
Which data type means "no value"?@void@null@char@empty
=Comments, Escape Sequence, I/O and Namespace
A single-line comment starts with?@//@/*@##@--
Which escape sequence gives a new line?@\n@\t@\b@\a
Which object is used to take input?@cin@cout@cerr@endl
Which operator is used with cout?@<<@>>@::@->
The main use of a namespace is to?@Avoid name conflicts@Speed up loops@Allocate memory@Delete objects
=Types of Namespace
A namespace without a name is called?@Unnamed namespace@Named namespace@Nested namespace@Standard namespace
A namespace inside another namespace is?@Nested namespace@Unnamed namespace@Namespace alias@Global block
Which gives a short name to a namespace?@Namespace alias@Using directive@Nested namespace@typedef class
cout and cin belong to which namespace?@std@iostream@global@sys
Which operator accesses a namespace member?@::@.@->@:
=Operators
What is the value of 7 % 3?@1@2@3@0
Which is a relational operator?@>=@&&@=@++
Which is the logical AND operator?@&&@&@||@!
x++ does what?@Increases x by 1@Decreases x by 1@Doubles x@Adds 2 to x
The conditional (ternary) operator is?@?:@::@->@<<
=Decision Making Statements
Which statement runs code only if a condition is true?@if@for@break@goto
Which block runs when the if condition is false?@else@case@do@continue
Which is best to check many conditions one by one?@else if ladder@for loop@return@comment
Which statement selects from many fixed values?@switch@while@goto@break
Which switch label runs when no case matches?@default@else@other@case 0
=Looping Statements
Which loop runs at least once?@do-while@for@while@nested for
Which loop is best when the count is known?@for@do-while@if@switch
A while loop checks the condition?@Before the body@After the body@Only once at the end@Never
How many times does for(i=0;i<5;i++) run?@5@4@6@0
A loop that never ends is called?@Infinite loop@Nested loop@Empty loop@Dead code
=Control Statements
Which statement stops a loop immediately?@break@continue@return 1@default
Which statement skips to the next iteration?@continue@break@goto@exit
Which statement jumps to a label?@goto@switch@break@continue
Which statement sends a value back from a function?@return@break@goto@cin
break is commonly used inside?@switch and loops@class names@header files@comments
=Arrays
An array stores?@Elements of the same type@Elements of any type@Only one value@Only text
Array index starts from?@0@1@-1@2
For int a[5], the last index is?@4@5@6@0
int a[3][4] is a?@Two-dimensional array@One-dimensional array@Pointer only@Structure
How many elements are in int a[2][3]?@6@5@3@2
=Arrays and Functions
When an array is passed to a function, what is received?@Address of the first element@Copy of every element@Only the last element@Only the size
Changing an array inside a function?@Changes the original array@Changes only a copy@Gives a syntax error@Deletes the array
Which call passes array a to function show?@show(a);@show(a[]);@show[a];@show(int a[]);
Which parameter receives a 1D int array?@int a[]@int a@array a@int[] &&
Along with an array we usually pass its?@Size@Name as text@Header file@Return type
=Strings
A C-style string ends with?@\0@\n@.@;
The string class needs which header?@string@math.h@iostream.h@stdlib
Which reads a full line with spaces?@getline()@cin >>@cout@scan()
How many bytes does char s[] = "CAT" use?@4@3@2@5
Which operator joins two string objects?@+@&@*@%
=String Functions
Which function gives the length of a C-style string?@strlen()@strcpy()@strcmp()@strcat()
Which function copies a string?@strcpy()@strcat()@strlen()@strrev()
Which function joins two strings?@strcat()@strcmp()@strcpy()@strlen()
strcmp() returns what for equal strings?@0@1@-1@true
Which string class function gives the length?@length()@count()@total()@end()
=Functions and Their Parts
A function is mainly used for?@Code reuse@Creating files only@Writing comments@Declaring headers
The three main parts of a function are?@Declaration, definition, calling@Input, loop, output@Class, object, method@Start, stop, pause
Predefined functions are called?@Library functions@User-defined functions@Virtual functions@Friend functions
The function body is written in the?@Definition@Declaration@Call@Header name
A function that returns nothing has return type?@void@int@null@char
=Types of User-Defined Functions
How many types are there based on arguments and return value?@4@2@3@5
void show() is a function with?@No arguments and no return value@Arguments and return value@Arguments, no return value@Return value only
void add(int a,int b) has?@Arguments but no return value@Return value but no arguments@Both@Neither
int get() has?@Return value but no arguments@Arguments but no return value@Both@Neither
int sum(int a,int b) has?@Arguments and return value@No arguments@No return value@Neither
=Parameters, Arguments and Recursion
Values passed in a function call are?@Arguments@Parameters@Keywords@Labels
Variables in the function definition are?@Parameters@Arguments@Constants@Objects
A function calling itself is called?@Recursion@Overloading@Overriding@Iteration
Recursion must have a?@Base case@for loop@Class@Pointer
Without a stopping condition, recursion causes?@Stack overflow@Faster output@Compile success only@Automatic exit
=Overloading, Return by Reference, Default Arguments
Overloaded functions must differ in?@Parameter list@Return type only@Variable names only@Comments
Function overloading is an example of?@Compile-time polymorphism@Run-time polymorphism@Inheritance@Encapsulation
Which declares return by reference?@int &get()@int get()@int get(&)@&int get()
It is unsafe to return a reference to a?@Local variable@Global variable@Static variable@Reference parameter
Default arguments are given from?@Right to left@Left to right@Middle first@Any order
=Storage Classes
The default storage class of a local variable is?@auto@static@extern@register
Which keeps its value between function calls?@static@auto@register@mutable
Which requests storage in a CPU register?@register@extern@static@auto
Which refers to a global variable defined elsewhere?@extern@auto@mutable@register
Which member can change inside a const object?@mutable@static const@auto@extern
=Structures
Which keyword creates a structure?@struct@structure@record@type
Structure members are accessed using?@. operator@:: operator@& operator@% operator
Which initializes struct S{int id; char g;}?@S s = {1,'A'};@S s = (1,'A');@S = {1,'A'};@s S = 1,'A';
Which declares an array of 10 structures?@Student s[10];@Student[10] = s;@struct 10 s;@s Student(10);
Unlike an array, a structure can hold?@Different data types@Only one type@Only integers@No data
=Pointers
A pointer stores?@An address@A character only@A comment@A loop
The address operator is?@&@*@#@->
The dereference operator is?@*@&@::@.
If p = a for an array a, *(p+1) gives?@a[1]@a[0]@Address of a@Size of a
Passing a pointer to a function lets it?@Change the original value@Change only a copy@Stop the program@Avoid declaration
=Memory Management
Which operator allocates memory at run time?@new@delete@sizeof@static
Which operator frees memory?@delete@new@remove@clear
How do you free memory from new int[5]?@delete[] p;@delete p[5];@free[] p;@remove p;
Static memory allocation happens at?@Compile time@Run time only@Link to internet@Program end
Forgetting delete causes?@Memory leak@Syntax error@Overloading@Recursion
=Virtual Functions
Which keyword declares a virtual function?@virtual@override@abstract@friend
Virtual functions provide?@Run-time polymorphism@Compile-time polymorphism@Data hiding only@Static binding
A virtual function is declared in the?@Base class@main() function@Header name@Namespace alias
A pure virtual function is written as?@virtual void f() = 0;@void virtual f();@virtual f() == 0;@pure void f();
In a payment system, pay() for Card, UPI and Cash should be?@Virtual and overridden@A macro@A global variable@A constructor
=OOP, Class, Object and Access Specifiers
A class is a?@Blueprint for objects@Loop type@Header file@Operator
An object is?@An instance of a class@A keyword@A library@A comment
The default access specifier in a class is?@private@public@protected@friend
Which members can be accessed from anywhere?@public@private@protected@hidden
protected members are accessible in?@The class and derived classes@Everywhere@Only main()@Nowhere
=Inheritance and Its Types
Inheritance mainly gives?@Code reusability@Memory leak@Data deletion@Infinite loops
The class that is inherited is called?@Base class@Derived class@Friend class@Object class
One derived class with two base classes is?@Multiple inheritance@Multilevel inheritance@Single inheritance@Hierarchical inheritance
A to B to C is?@Multilevel inheritance@Multiple inheritance@Hybrid only@Single inheritance
One base class with many derived classes is?@Hierarchical inheritance@Multiple inheritance@Multilevel inheritance@Single inheritance
=Polymorphism and Its Types
Polymorphism means?@Many forms@Many files@Single form@Hidden data
How many main types of polymorphism are there?@2@1@5@10
Operator overloading is?@Compile-time polymorphism@Run-time polymorphism@Abstraction@Inheritance
Function overriding is?@Run-time polymorphism@Compile-time polymorphism@Encapsulation@Recursion
Overriding needs which concept?@Inheritance@Namespace@Array@Goto
=Data Abstraction and Encapsulation
Wrapping data and functions in one unit is?@Encapsulation@Inheritance@Recursion@Overloading
Showing only essential details is?@Abstraction@Polymorphism@Iteration@Compilation
Data hiding is mainly done using?@private@public@goto@extern
An abstract class has at least one?@Pure virtual function@Static loop@Friend class@Default argument
Private data is usually accessed through?@Public member functions@Comments@Header files@Labels
=Exception Handling and Its Types
Which block contains code that may cause an error?@try@catch@throw@final
Which keyword raises an exception?@throw@try@raise@error
Which block handles the exception?@catch@try@throw@switch
A catch-all block is written as?@catch(...)@catch(all)@catch(*)@catch()
One try with many catch blocks is called?@Multiple catch@Single catch@Nested loop@Catch all
=File Handling
Which header is used for file handling?@fstream@filestream@conio.h@string
Which class is used to write to a file?@ofstream@ifstream@istream@cin
Which class is used to read from a file?@ifstream@ofstream@ostream@cout
Which mode adds data at the end of a file?@ios::app@ios::in@ios::trunc@ios::beg
Which function closes a file?@close()@end()@stop()@exit()
`
  .trim()
  .split('\n')
  .forEach(function (line) {
    if (line.charAt(0) === '=') {
      var k = 'cpp_' + (CPP_KEYS.length + 1);
      CPP_KEYS.push(k);
      QUIZ[k] = {
        name: 'C++: ' + line.slice(1),
        desc: 'Basic concept questions',
        color: '#1e40af',
        color2: '#3b82f6',
        ink: '#ffffff',
        tag: 'C++',
        q: [],
      };
    } else QUIZ[CPP_KEYS[CPP_KEYS.length - 1]].q.push(line.split('@'));
  });
delete QUIZ.cpp; // old c++ test not needed now

/* ===== app ===== */
(function () {
  'use strict';
  var KEY = 'webdevQuizPortal.v2',
    SECONDS = 30,
    COUNTS = [10, 25, 50];
  // ALLOWED STUDENTS: only these name + ID pairs can log in. Edit here to add or remove students.
  var STUDENTS = {
    EDF1688: 'GURUCHANDRAN S',
    EDF1684: 'KALAIYARASI T',
    EDF1685: 'DIVYASHREE S',
    EDF1755: 'YOKESH E',
    EDF1743: 'VIGNESH S',
    EDF1676: 'KANIKA K',
    EDF1504: 'SARAN S',
    EDF1714: 'PRAVEEN R',
    EDF1706: 'GOKUL PRASATH M',
    EDF1763: 'KHALIDH S',
    EDF1766: 'HARIPRASATH S',
  };
  // SUBJECTS PER STUDENT: these students see only the subjects listed here (Full Stack course = HTML, CSS, JavaScript).
  // A student who is not listed here sees every subject.
  var FULLSTACK = [
    'html',
    'css',
    'js_basic',
    'js_datatype',
    'js_operators',
    'js_if',
    'js_function',
  ];
  var DCA = ['dca_word', 'dca_excel', 'dca_ppt', 'dca']; // Word, Excel, PowerPoint, then the 100-question full test
  var PY = [
    'py_intro',
    'py_datatype',
    'py_variable',
    'py_operator',
    'py_decision',
    'py_tkinter',
    'py_numpy',
    'py_exception',
    'py_datetime',
    'py_regex',
  ];
  var COURSES = {
    EDF1688: FULLSTACK,
    EDF1684: FULLSTACK,
    EDF1685: FULLSTACK,
    EDF1755: DCA.concat(['excel']), // DCA + Advanced Excel
    EDF1743: ['excel'], // Advanced Excel only
    EDF1676: PY, // Python
    EDF1504: DCA, // DCA
    EDF1714: [
      'c_basic',
      'c_datatype',
      'c_variable',
      'c_operator',
      'c_if',
      'c_array',
      'c_function',
      'c_pointer',
      'c_struct',
      'c_enum',
      'java',
    ], // C (10 topics, in order) + Java
    EDF1706: PY, // Python
    EDF1763: DCA, // DCA
    EDF1766: CPP_KEYS, // C++
  };
  // PORTAL HEADING PER STUDENT: the name shown at the top after login. A student who is not listed sees "Test Hub".
  var TITLES = {
    EDF1688: 'Full Stack Test Hub',
    EDF1684: 'Full Stack Test Hub',
    EDF1685: 'Full Stack Test Hub',
    EDF1755: 'DCA and Advanced Excel Test Hub',
    EDF1743: 'Advanced Excel Test Hub',
    EDF1676: 'Python Test Hub',
    EDF1706: 'Python Test Hub',
    EDF1504: 'DCA Test Hub',
    EDF1763: 'DCA Test Hub',
    EDF1714: 'C and Java Test Hub',
    EDF1766: 'C++ Test Hub',
  };
  function portalTitle(id) {
    return has(TITLES, id) ? TITLES[id] : 'Test Hub';
  }
  function setBrand(id) {
    var t = portalTitle(id),
      h = '<span class="logo">' + esc(t.charAt(0)) + '</span>' + esc(t);
    $('brandDash').innerHTML = h;
    $('brandRes').innerHTML = h;
    document.title = t;
  }
  // SUBJECT GROUPS: a group shows as ONE card on the dashboard; clicking it opens its topics.
  var GROUPS = {
    js: {
      name: 'JavaScript',
      desc: 'Topic-wise tests: basics, data types, operators, control statements and functions',
      color: '#7c3aed',
      color2: '#a78bfa',
      ink: '#ffffff',
      glyph: 'JS',
      members: ['js_basic', 'js_datatype', 'js_operators', 'js_if', 'js_function'],
    },
    cgroup: {
      name: 'C Language',
      desc: 'Topic-wise tests: basics, data types, variables, operators, control statements, arrays, functions, pointers, structures and more',
      color: '#be185d',
      color2: '#f472b6',
      ink: '#ffffff',
      glyph: 'C',
      members: [
        'c_basic',
        'c_datatype',
        'c_variable',
        'c_operator',
        'c_if',
        'c_array',
        'c_function',
        'c_pointer',
        'c_struct',
        'c_enum',
      ],
    },
  };
  [QUIZ, GROUPS].forEach(function (o) {
    Object.keys(o).forEach(function (k) {
      o[k].color = '#1e40af';
      o[k].color2 = '#3b82f6';
      o[k].ink = '#ffffff';
    });
  }); // all course cards blue
  var openGroup = null;
  function groupOf(k) {
    var r = null;
    Object.keys(GROUPS).forEach(function (g) {
      if (GROUPS[g].members.indexOf(k) >= 0) r = g;
    });
    return r;
  }
  // used by the Q & A page: who is logged in and which subjects they have
  window.qaUser = function () {
    var staff = isStaff(db.current);
    var keys = staff ? CPP_KEYS : subjectsFor(db.current);
    return {
      staff: staff,
      // subjects whose test this student has finished
      done: keys
        .filter(function (k) {
          return !staff && stats(k).n > 0;
        })
        .map(function (k) {
          return QUIZ[k].name;
        }),
      names: keys.map(function (k) {
        return QUIZ[k].name;
      }),
      cpp: keys
        .filter(function (k) {
          return CPP_KEYS.indexOf(k) >= 0;
        })
        .map(function (k) {
          return [
            QUIZ[k].name,
            QUIZ[k].q.map(function (r) {
              return [r[0], r[1]];
            }),
          ];
        }),
    };
  };
  function subjectsFor(id) {
    return (has(COURSES, id) ? COURSES[id] : Object.keys(QUIZ)).filter(function (k) {
      return QUIZ[k];
    });
  }
  function memberList(g) {
    var all = subjectsFor(db.current);
    return GROUPS[g].members.filter(function (k) {
      return all.indexOf(k) >= 0;
    });
  }
  // LOCK: a subject opens only after every subject before it (in the student's list) has been finished at least once.
  // A student with only one subject never sees a lock.
  function lockedBy(k) {
    var list = subjectsFor(db.current),
      idx = list.indexOf(k);
    for (var j = 0; j < idx; j++) {
      if (stats(list[j]).n === 0) return list[j];
    }
    return null;
  }
  function groupStats(g) {
    var ms = memberList(g),
      n = 0,
      best = 0;
    ms.forEach(function (k) {
      var x = stats(k);
      n += x.n;
      best = Math.max(best, x.best);
    });
    return { n: n, best: best, count: ms.length };
  }
  // STAFF: these IDs open the Staff Panel (all students' test details). Edit here to add staff.
  var STAFF = {
    552: 'SRUTHI T',
  };
  var GLYPH = {
    py_tkinter: 'P14',
    py_numpy: 'P15',
    py_exception: 'P16',
    py_datetime: 'P17',
    py_regex: 'P18',
    py_intro: 'P1',
    py_datatype: 'P2',
    py_variable: 'P3',
    py_operator: 'P4',
    py_decision: 'P5',
    html: '</>',
    css: '{ }',
    js_basic: 'JS',
    js_datatype: 'Dt',
    js_operators: '+/-',
    js_if: 'if',
    js_function: 'f()',
    excel: 'fx',
    dca: 'DCA',
    python: 'Py',
    c: 'C',
    c_basic: 'C1',
    c_datatype: 'C2',
    c_variable: 'C3',
    c_operator: 'C4',
    c_if: 'C5',
    c_array: 'C6',
    c_function: 'C7',
    c_pointer: 'C8',
    c_struct: 'C9',
    c_enum: 'C10',
    cpp: 'C++',
    java: 'Jv',
    dca_word: 'W',
    dca_excel: 'X',
    dca_ppt: 'P',
  };
  CPP_KEYS.forEach(function (k, i) {
    GLYPH[k] = 'P' + (i + 1);
  });
  var $ = function (id) {
    return document.getElementById(id);
  };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function norm(s) {
    return String(s)
      .toUpperCase()
      .replace(/[.\s]+/g, ' ')
      .trim();
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)),
        t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  function has(o, id) {
    return Object.prototype.hasOwnProperty.call(o, id);
  }
  function isStaff(id) {
    return has(STAFF, id);
  }
  function allowed(id) {
    return has(STUDENTS, id) || has(STAFF, id);
  }
  function nameOf(id) {
    return has(STAFF, id) ? STAFF[id] : STUDENTS[id];
  }
  function sname(k) {
    return QUIZ[k]
      ? QUIZ[k].name
      : k === 'cpp'
        ? 'C++ (old test)'
        : k === 'js'
          ? 'JavaScript (old test)'
          : k === 'python'
            ? 'Python (old test)'
            : k;
  }

  var db = null;
  try {
    db = JSON.parse(localStorage.getItem(KEY));
  } catch (e) {}
  db = db || { students: {}, current: null };
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch (e) {}
  }
  // clear old results: a student's results saved before this time are removed
  var RESET = { EDF1714: 1798097975598 }; // PRAVEEN R
  function isOld(id, date) {
    return has(RESET, id) && date < RESET[id];
  }
  if (db.students.EDF1714) {
    db.students.EDF1714.history = db.students.EDF1714.history.filter(function (h) {
      return !isOld('EDF1714', h.date);
    });
    db.students.EDF1714.seen = {};
    save();
  }
  function me() {
    return db.students[db.current];
  }
  // paste the Google web app link here to save results online
  var SHEET_URL = '';
  function sync() {
    if (!SHEET_URL) return;
    fetch(SHEET_URL)
      .then(function (r) {
        return r.json();
      })
      .then(function (rows) {
        var online = {};
        rows.forEach(function (r) {
          var id = String(r.id);
          online[id + '|' + r.date] = 1;
          if (!has(STUDENTS, id) || isOld(id, r.date)) return;
          var st = db.students[id] || (db.students[id] = { history: [], seen: {} });
          st.name = STUDENTS[id];
          if (
            !st.history.some(function (h) {
              return h.date === r.date;
            })
          )
            st.history.push({
              sub: r.sub,
              score: r.score,
              total: r.total,
              pct: r.pct,
              date: r.date,
            });
        });
        Object.keys(db.students).forEach(function (id) {
          db.students[id].history
            .sort(function (a, b) {
              return a.date - b.date;
            })
            .forEach(function (h) {
              if (online[id + '|' + h.date]) return;
              fetch(SHEET_URL, {
                method: 'POST',
                keepalive: true,
                headers: { 'Content-Type': 'text/plain' },
                body: JSON.stringify({
                  id: id,
                  name: STUDENTS[id],
                  sub: h.sub,
                  score: h.score,
                  total: h.total,
                  pct: h.pct,
                  date: h.date,
                }),
              }).catch(function () {});
            });
        });
        save();
        if ($('dashScreen').classList.contains('active')) dash();
        else if ($('staffScreen').classList.contains('active')) renderStaff();
      })
      .catch(function () {
        toast('Online results could not load. Check internet.');
      });
  }
  function go(id) {
    document.querySelectorAll('.screen').forEach(function (s) {
      s.classList.toggle('active', s.id === id);
    });
    document.body.classList.toggle('calm', id === 'quizScreen');
    window.scrollTo(0, 0);
  }
  function theme(el, k) {
    var s = QUIZ[k];
    el.style.setProperty('--sub', s.color);
    el.style.setProperty('--sub2', s.color2);
    el.style.setProperty('--subink', s.ink);
  }
  function countUp(el, to, suffix) {
    if (reduce || to === 0) {
      el.textContent = to + suffix;
      return;
    }
    var n = 0,
      step = Math.max(1, Math.ceil(to / 30)),
      t = setInterval(function () {
        n = Math.min(to, n + step);
        el.textContent = n + suffix;
        if (n >= to) clearInterval(t);
      }, 35);
  }

  /* ---------- CONFETTI ---------- */
  function confetti() {
    var c = $('confetti'),
      x = c.getContext && c.getContext('2d');
    if (!x || reduce) return;
    c.width = innerWidth;
    c.height = innerHeight;
    var cols = ['#6dd5fa', '#2193f6', '#0052d4', '#00c6ff', '#a8e0ff', '#4facfe', '#ffffff'],
      ps = [],
      f = 0;
    for (var i = 0; i < 130; i++)
      ps.push({
        x: Math.random() * c.width,
        y: -30 - Math.random() * c.height * 0.6,
        w: 6 + Math.random() * 7,
        h: 9 + Math.random() * 8,
        vy: 2 + Math.random() * 4,
        s: Math.random() * 6,
        r: Math.random() * 6,
        vr: -0.2 + Math.random() * 0.4,
        c: cols[i % cols.length],
      });
    (function loop() {
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach(function (p) {
        p.y += p.vy;
        p.s += 0.06;
        p.x += Math.sin(p.s) * 1.6;
        p.r += p.vr;
        x.save();
        x.translate(p.x, p.y);
        x.rotate(p.r);
        x.fillStyle = p.c;
        x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        x.restore();
      });
      if (++f < 260) requestAnimationFrame(loop);
      else x.clearRect(0, 0, c.width, c.height);
    })();
  }
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.remove('on');
    void t.offsetWidth;
    t.classList.add('on');
  }

  /* ---------- LOGIN + BOOT SEQUENCE ---------- */
  function boot() {
    setTimeout(function () {
      try {
        $('stName').focus({ preventScroll: true });
      } catch (e) {}
    }, 700);
  }
  ['stName', 'stId'].forEach(function (id) {
    var el = $(id);
    el.addEventListener('input', function () {
      var p = el.selectionStart;
      el.value = el.value.toUpperCase();
      try {
        el.setSelectionRange(p, p);
      } catch (e) {}
      el.classList.remove('bad');
      $('loginErr').textContent = '';
    });
  });
  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = norm($('stName').value),
      id = $('stId').value.trim().toUpperCase(),
      err = $('loginErr');
    ['stName', 'stId'].forEach(function (k) {
      $(k).classList.remove('bad');
    });
    if (!name || !id) {
      void $('stName').offsetWidth;
      $('stName').classList.toggle('bad', !name);
      $('stId').classList.toggle('bad', !id);
      err.textContent = 'Please enter both your name and Student ID.';
      return;
    }
    if (allowed(id) && (role === 'staff') !== isStaff(id)) {
      void $('stName').offsetWidth;
      $('stId').classList.add('bad');
      err.textContent = isStaff(id)
        ? 'This ID belongs to staff. Please choose the Staff tab.'
        : 'This ID belongs to a student. Please choose the Student tab.';
      return;
    }
    if (!allowed(id) || norm(nameOf(id)) !== name) {
      void $('stName').offsetWidth;
      $('stName').classList.add('bad');
      $('stId').classList.add('bad');
      err.textContent = 'Name and ID do not match. Please check and try again.';
      return;
    }
    err.textContent = '';
    if (isStaff(id)) {
      db.current = id;
      save();
      staffView();
      sync();
      return;
    }
    var st = db.students[id] || (db.students[id] = { history: [], seen: {} });
    st.name = STUDENTS[id];
    openGroup = null;
    db.current = id;
    save();
    dash();
    sync();
  });
  var role = 'student';
  function setRole(r) {
    role = r;
    var st = r === 'staff';
    if ($('idEye')) hideId();
    $('tabStudent').classList.toggle('on', !st);
    $('tabStaff').classList.toggle('on', st);
    $('tabStudent').setAttribute('aria-selected', String(!st));
    $('tabStaff').setAttribute('aria-selected', String(st));
    $('loginTitle').textContent = st ? 'Staff Login' : 'Student Login';
    $('loginSub').textContent = st
      ? "Sign in to see all students' test details."
      : 'Welcome back! Sign in to start your quiz.';
    $('stId').placeholder = st ? 'STAFF ID' : 'STUDENT ID';
    $('stId').setAttribute('aria-label', st ? 'Staff ID' : 'Student ID');
    $('loginFoot').innerHTML = st
      ? 'Only registered staff can log in &rarr;'
      : 'Only registered students can log in &rarr;';
    $('loginErr').textContent = '';
    ['stName', 'stId'].forEach(function (k) {
      $(k).classList.remove('bad');
    });
    try {
      $('stName').focus({ preventScroll: true });
    } catch (e) {}
  }
  function hideId() {
    $('stId').type = 'password';
    $('idEye').classList.remove('on');
    $('idEye').setAttribute('aria-pressed', 'false');
    $('idEye').setAttribute('aria-label', 'Show ID');
  }
  $('idEye').addEventListener('click', function () {
    var show = $('stId').type === 'password';
    $('stId').type = show ? 'text' : 'password';
    this.classList.toggle('on', show);
    this.setAttribute('aria-pressed', String(show));
    this.setAttribute('aria-label', show ? 'Hide ID' : 'Show ID');
    $('stId').focus();
  });
  $('tabStudent').addEventListener('click', function () {
    setRole('student');
  });
  $('tabStaff').addEventListener('click', function () {
    setRole('staff');
  });
  function logout() {
    openGroup = null;
    db.current = null;
    save();
    document.title = 'Test Hub';
    $('loginForm').reset();
    setRole('student');
    go('loginScreen');
    boot();
  }
  $('logoutBtn').addEventListener('click', logout);
  $('groupBack').addEventListener('click', function () {
    openGroup = null;
    dash();
  });
  $('staffLogout').addEventListener('click', logout);

  /* ---------- DASHBOARD ---------- */
  function stats(k) {
    var h = me().history.filter(function (x) {
      return x.sub === k;
    });
    return {
      n: h.length,
      best: h.reduce(function (m, x) {
        return Math.max(m, x.pct);
      }, 0),
    };
  }
  function tilt(card) {
    if (reduce || !window.matchMedia('(hover:hover)').matches) return;
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect(),
        px = (e.clientX - r.left) / r.width - 0.5,
        py = (e.clientY - r.top) / r.height - 0.5;
      card.style.animation = 'none';
      card.style.transform =
        'translateY(-6px) rotateX(' + -py * 8 + 'deg) rotateY(' + px * 10 + 'deg)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  }
  function dash() {
    var st = me();
    st.name = STUDENTS[db.current];
    $('avatar').textContent = st.name
      .split(' ')
      .map(function (w) {
        return w[0];
      })
      .slice(0, 2)
      .join('');
    $('userName').textContent = st.name;
    $('welcome').textContent = 'Welcome, ' + st.name.split(' ')[0];
    setBrand(db.current);
    var hh = st.history,
      avg = hh.length
        ? Math.round(
            hh.reduce(function (a, x) {
              return a + x.pct;
            }, 0) / hh.length,
          )
        : 0,
      bst = hh.reduce(function (m, x) {
        return Math.max(m, x.pct);
      }, 0);
    $('summary').innerHTML =
      '<div><b id="sA">0</b><span>Tests taken</span></div><div><b id="sB">0</b><span>Average score</span></div><div><b id="sC">0</b><span>Best score</span></div>';
    countUp($('sA'), hh.length, '');
    countUp($('sB'), avg, '%');
    countUp($('sC'), bst, '%');
    var box = $('subjects');
    box.innerHTML = '';
    var list = subjectsFor(db.current),
      items = [],
      seenG = {};
    if (openGroup) {
      items = memberList(openGroup).map(function (k) {
        return { k: k };
      });
      if (!items.length) openGroup = null;
    }
    if (!openGroup) {
      items = [];
      list.forEach(function (k) {
        var g = groupOf(k);
        if (g) {
          if (!seenG[g]) {
            seenG[g] = 1;
            items.push({ g: g });
          }
        } else items.push({ k: k });
      });
    }
    $('groupBar').hidden = !openGroup;
    $('dashHint').textContent = openGroup
      ? 'Choose a ' + GROUPS[openGroup].name + ' topic to start your test.'
      : 'Choose a subject to start your test.';
    if (openGroup) $('groupTitle').textContent = GROUPS[openGroup].name + ' topics';
    items.forEach(function (it, idx) {
      var s,
        x,
        badge,
        glyph,
        btnText,
        onClick,
        lock = null;
      if (it.g) {
        s = GROUPS[it.g];
        x = groupStats(it.g);
        badge = x.count + ' topics';
        glyph = s.glyph;
        btnText = '▶ Open ' + s.name + ' topics';
        onClick = function () {
          openGroup = it.g;
          dash();
        };
        lock = lockedBy(memberList(it.g)[0]);
      } else {
        s = QUIZ[it.k];
        x = stats(it.k);
        badge = testSize(it.k) + ' questions';
        glyph = GLYPH[it.k];
        btnText = x.n ? '▶ Run again' : '▶ Run ' + s.name + ' test';
        onClick = function () {
          openSetup(it.k);
        };
        lock = lockedBy(it.k);
      }
      var c = document.createElement('article');
      c.className = 'file' + (lock ? ' locked' : '');
      c.style.cssText =
        '--c:' +
        s.color +
        ';--c2:' +
        s.color2 +
        ';--ci:' +
        s.ink +
        ';animation-delay:' +
        (idx * 0.08 + 0.2) +
        's';
      c.innerHTML =
        '<div class="file-bar"><span>' +
        esc(s.name) +
        '</span><em>' +
        badge +
        '</em></div>' +
        '<div class="file-body"><div class="glyph">' +
        esc(glyph) +
        '</div><h3>' +
        esc(s.name) +
        '</h3><p>' +
        esc(s.desc) +
        '</p>' +
        '<div class="meter"><i data-w="' +
        x.best +
        '"></i></div>' +
        '<div class="sub-stats"><span>best: ' +
        (x.n ? x.best + '%' : '--') +
        '</span><span>attempts: ' +
        x.n +
        '</span></div></div>';
      var bt = document.createElement('button');
      bt.className = 'btn primary block';
      bt.textContent = btnText;
      if (lock) {
        bt.textContent = '🔒 Locked: finish ' + QUIZ[lock].name + ' first';
        bt.disabled = true;
        bt.title = 'Complete ' + QUIZ[lock].name + ' to unlock this test';
      } else bt.addEventListener('click', onClick);
      c.lastChild.appendChild(bt);
      box.appendChild(c);
    });
    var tb = document.querySelector('#history tbody');
    tb.innerHTML = '';
    var rec = st.history.slice(-8).reverse();
    if (!rec.length)
      tb.innerHTML =
        '<tr><td colspan="4" class="muted">No attempts yet. Run a test to see it here.</td></tr>';
    rec.forEach(function (h) {
      var cls = h.pct >= 70 ? 'g' : h.pct >= 50 ? 'o' : 'r',
        tr = document.createElement('tr');
      tr.innerHTML =
        '<td>' +
        new Date(h.date).toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }) +
        '</td><td>' +
        esc(sname(h.sub)) +
        '</td><td>' +
        h.score +
        ' / ' +
        h.total +
        '</td><td><span class="pill ' +
        cls +
        '">' +
        h.pct +
        '%</span></td>';
      tb.appendChild(tr);
    });
    go('dashScreen');
    setTimeout(function () {
      document.querySelectorAll('.meter i').forEach(function (i) {
        i.style.width = i.dataset.w + '%';
      });
    }, 60);
  }

  /* ---------- SETUP MODAL ---------- */
  var pick = { k: null, n: 50 };
  function seenList(k) {
    var st = me();
    st.seen = st.seen || {};
    return st.seen[k] || [];
  }
  function freshCount(k) {
    var sn = seenList(k);
    return QUIZ[k].q.filter(function (r) {
      return sn.indexOf(r[0]) < 0;
    }).length;
  }
  function note() {
    var f = freshCount(pick.k),
      tot = QUIZ[pick.k].q.length,
      el = $('mNote');
    if (f === tot) el.textContent = 'All questions are new for you.';
    else if (f === 0)
      el.textContent = 'You have finished every question once. A fresh round starts now.';
    else if (f >= pick.n)
      el.textContent =
        'Retest: you will get ' + pick.n + ' new questions you have not seen before.';
    else
      el.textContent =
        'Only ' +
        f +
        ' new question' +
        (f === 1 ? '' : 's') +
        ' left, so ' +
        (pick.n - f) +
        ' earlier question' +
        (pick.n - f === 1 ? '' : 's') +
        ' will repeat.';
  }
  // EVERY subject: a test always has 50 questions (or fewer if the subject has fewer). No count options.
  // A Continue message is shown first, then the questions open directly.
  var TEST_SIZE = 50;
  function testSize(k) {
    return Math.min(k === 'java' || k.indexOf('c_') === 0 ? 30 : TEST_SIZE, QUIZ[k].q.length);
  }
  function openSetup(k) {
    if (lockedBy(k)) {
      toast('🔒 Finish ' + QUIZ[lockedBy(k)].name + ' first');
      return;
    }
    var s = QUIZ[k];
    pick.k = k;
    pick.n = testSize(k);
    theme($('modal'), k);
    $('mBadge').textContent = s.tag;
    $('mTitle').textContent = s.name + ' test';
    $('mLabel').style.display = 'none';
    $('counts').style.display = 'none';
    $('mStart').textContent = 'Continue';
    $('mNote').textContent = 'This test has ' + pick.n + ' questions. Click Continue to begin.';
    $('modal').hidden = false;
    $('mStart').focus();
  }
  $('mCancel').addEventListener('click', function () {
    $('modal').hidden = true;
  });
  $('modal').addEventListener('click', function (e) {
    if (e.target === $('modal')) $('modal').hidden = true;
  });
  $('mStart').addEventListener('click', function () {
    $('modal').hidden = true;
    start(pick.k, pick.n);
  });

  /* ---------- TEST ---------- */
  var T = null;
  function start(k, n) {
    var all = QUIZ[k].q,
      sn = seenList(k);
    var fresh = all.filter(function (r) {
        return sn.indexOf(r[0]) < 0;
      }),
      old = all.filter(function (r) {
        return sn.indexOf(r[0]) >= 0;
      });
    var chosen =
      fresh.length >= n
        ? shuffle(fresh).slice(0, n)
        : shuffle(fresh).concat(shuffle(old).slice(0, n - fresh.length));
    me().seen[k] =
      fresh.length >= n
        ? sn.concat(
            chosen.map(function (r) {
              return r[0];
            }),
          )
        : chosen.map(function (r) {
            return r[0];
          });
    save();
    var items = shuffle(chosen).map(function (r) {
      return {
        q: r[0],
        opts: shuffle(
          [r[1], r[2], r[3], r[4]].map(function (t, i) {
            return { t: t, ok: i === 0 };
          }),
        ),
        pick: -1,
      };
    });
    T = {
      k: k,
      items: items,
      i: 0,
      score: 0,
      wrong: 0,
      streak: 0,
      best: 0,
      left: SECONDS,
      timer: null,
      locked: false,
    };
    ['quizScreen', 'resultScreen'].forEach(function (id) {
      theme($(id), k);
    });
    $('qSubject').textContent = QUIZ[k].name;
    $('sbFile').textContent = QUIZ[k].name;
    go('quizScreen');
    show();
  }
  function status() {
    $('sbQ').textContent = 'Q ' + (T.i + 1) + '/' + T.items.length;
    $('sbC').textContent = T.score;
    $('sbW').textContent = T.wrong;
    $('sbS').querySelector('b').textContent = T.streak;
    $('sbS').classList.toggle('on', T.streak >= 2);
  }
  function show() {
    var it = T.items[T.i];
    T.locked = false;
    $('qCount').textContent = 'Question ' + (T.i + 1) + ' of ' + T.items.length;
    $('progBar').style.width = (T.i / T.items.length) * 100 + '%';
    var q = $('qText');
    q.textContent = it.q;
    q.style.animation = 'none';
    void q.offsetWidth;
    q.style.animation = '';
    var box = $('opts');
    box.innerHTML = '';
    it.opts.forEach(function (o, idx) {
      var b = document.createElement('button');
      b.className = 'opt';
      b.innerHTML = '<kbd>' + (idx + 1) + '</kbd><span></span>';
      b.lastChild.textContent = o.t;
      b.addEventListener('click', function () {
        lock(idx);
      });
      box.appendChild(b);
    });
    var f = $('feedback');
    f.textContent = '';
    f.className = 'feedback';
    $('nextBtn').hidden = true;
    status();
    timer();
  }
  function timer() {
    clearInterval(T.timer);
  } /* timer removed: no time limit */
  function lock(idx) {
    if (T.locked) return;
    T.locked = true;
    clearInterval(T.timer);
    var it = T.items[T.i];
    it.pick = idx;
    var right = idx >= 0 && it.opts[idx].ok;
    document.querySelectorAll('.opt').forEach(function (b, n) {
      b.disabled = true;
      if (n === idx) b.classList.add(right ? 'right' : 'wrong');
      else b.classList.add('dim');
    });
    var f = $('feedback');
    if (right) {
      T.score++;
      T.streak++;
      T.best = Math.max(T.best, T.streak);
      f.textContent = 'Correct! Well done.';
      f.className = 'feedback ok';
      if (T.streak >= 3 && !reduce) toast('🔥 ' + T.streak + ' in a row!');
    } else {
      T.wrong++;
      T.streak = 0;
      f.textContent = 'Wrong';
      f.className = 'feedback no';
    }
    status();
    var nb = $('nextBtn');
    nb.textContent = T.i === T.items.length - 1 ? 'Finish test' : 'Next question';
    nb.hidden = false;
    nb.focus();
  }
  $('nextBtn').addEventListener('click', next);
  function next() {
    if (!T || !T.locked) return;
    T.i++;
    T.i >= T.items.length ? finish() : show();
  }
  $('exitBtn').addEventListener('click', function () {
    if (confirm('Exit this test? Your progress will be lost.')) {
      clearInterval(T.timer);
      dash();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (!$('quizScreen').classList.contains('active') || !T) return;
    if (e.key >= '1' && e.key <= '4' && !T.locked) {
      if (document.querySelectorAll('.opt')[+e.key - 1]) lock(+e.key - 1);
    } else if (e.key === 'Enter' && T.locked && document.activeElement !== $('nextBtn')) {
      e.preventDefault();
      next();
    }
  });

  /* ---------- STAFF PANEL ---------- */
  function allRows() {
    var out = [];
    Object.keys(STUDENTS).forEach(function (id) {
      var s = db.students[id];
      ((s && s.history) || []).forEach(function (h) {
        out.push({ id: id, name: STUDENTS[id], h: h });
      });
    });
    return out.sort(function (a, b) {
      return b.h.date - a.h.date;
    });
  }
  function fdate(t) {
    return new Date(t).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  function pc(p) {
    return p >= 70 ? 'g' : p >= 50 ? 'o' : 'r';
  }
  function staffView() {
    var nm = STAFF[db.current];
    $('staffAvatar').textContent = nm
      .split(' ')
      .map(function (w) {
        return w[0];
      })
      .slice(0, 2)
      .join('');
    $('staffName').textContent = nm;
    $('staffWelcome').textContent = 'Welcome, ' + nm.split(' ')[0];
    var fs = $('fStudent'),
      fb = $('fSub'),
      ps = fs.value,
      pb = fb.value;
    fs.innerHTML =
      '<option value="">All students</option>' +
      Object.keys(STUDENTS)
        .map(function (id) {
          return (
            '<option value="' + esc(id) + '">' + esc(STUDENTS[id]) + ' (' + esc(id) + ')</option>'
          );
        })
        .join('');
    fb.innerHTML =
      '<option value="">All subjects</option>' +
      Object.keys(QUIZ)
        .map(function (k) {
          return '<option value="' + esc(k) + '">' + esc(QUIZ[k].name) + '</option>';
        })
        .join('');
    fs.value = ps;
    fb.value = pb;
    renderStaff();
    go('staffScreen');
  }
  function renderStaff() {
    var rows = allRows(),
      ids = Object.keys(STUDENTS);
    var avg = rows.length
      ? Math.round(
          rows.reduce(function (a, r) {
            return a + r.h.pct;
          }, 0) / rows.length,
        )
      : 0;
    $('staffSummary').innerHTML =
      '<div><b>' +
      ids.length +
      '</b><span>Students</span></div><div><b>' +
      rows.length +
      '</b><span>Tests finished</span></div><div><b>' +
      avg +
      '%</b><span>Class average</span></div>';
    var tb = document.querySelector('#stuTable tbody');
    tb.innerHTML = '';
    ids.forEach(function (id) {
      var mine = rows.filter(function (r) {
          return r.id === id;
        }),
        best = {};
      mine.forEach(function (r) {
        best[r.h.sub] = Math.max(best[r.h.sub] || 0, r.h.pct);
      });
      var a = mine.length
        ? Math.round(
            mine.reduce(function (x, r) {
              return x + r.h.pct;
            }, 0) / mine.length,
          )
        : 0;
      var b = mine.reduce(function (m, r) {
        return Math.max(m, r.h.pct);
      }, 0);
      var subs =
        Object.keys(best)
          .map(function (k) {
            return esc(sname(k)) + ' ' + best[k] + '%';
          })
          .join(' · ') || '-';
      var tr = document.createElement('tr');
      tr.className = 'click';
      tr.title = 'Click to see only this student';
      tr.innerHTML =
        '<td>' +
        esc(id) +
        '</td><td>' +
        esc(STUDENTS[id]) +
        '</td><td>' +
        mine.length +
        '</td><td>' +
        (mine.length ? '<span class="pill ' + pc(a) + '">' + a + '%</span>' : '-') +
        '</td><td>' +
        (mine.length ? b + '%' : '-') +
        '</td><td>' +
        subs +
        '</td><td>' +
        (mine.length ? fdate(mine[0].h.date) : 'Not started') +
        '</td>';
      tr.addEventListener('click', function () {
        $('fStudent').value = id;
        renderAttempts();
      });
      tb.appendChild(tr);
    });
    renderAttempts();
  }
  function filtered() {
    var s = $('fStudent').value,
      b = $('fSub').value;
    return allRows().filter(function (r) {
      return (!s || r.id === s) && (!b || r.h.sub === b);
    });
  }
  function renderAttempts() {
    var rows = filtered(),
      tb = document.querySelector('#attTable tbody');
    tb.innerHTML = '';
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="6" class="muted">No tests finished yet.</td></tr>';
      return;
    }
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td>' +
        fdate(r.h.date) +
        '</td><td>' +
        esc(r.name) +
        '</td><td>' +
        esc(r.id) +
        '</td><td>' +
        esc(sname(r.h.sub)) +
        '</td><td>' +
        r.h.score +
        ' / ' +
        r.h.total +
        '</td><td><span class="pill ' +
        pc(r.h.pct) +
        '">' +
        r.h.pct +
        '%</span></td>';
      tb.appendChild(tr);
    });
  }
  $('fStudent').addEventListener('change', renderAttempts);
  $('fSub').addEventListener('change', renderAttempts);
  $('csvBtn').addEventListener('click', function () {
    var lines = [['Date', 'Student', 'ID', 'Subject', 'Score', 'Total', 'Percent']];
    filtered().forEach(function (r) {
      lines.push([fdate(r.h.date), r.name, r.id, sname(r.h.sub), r.h.score, r.h.total, r.h.pct]);
    });
    var csv = lines
      .map(function (l) {
        return l
          .map(function (c) {
            return '"' + String(c).replace(/"/g, '""') + '"';
          })
          .join(',');
      })
      .join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
    a.download = 'quiz-results.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  /* ---------- RESULT ---------- */
  function finish() {
    var n = T.items.length,
      pct = Math.round((T.score / n) * 100),
      skipped = T.items.filter(function (i) {
        return i.pick < 0;
      }).length,
      wrong = n - T.score - skipped;
    me().history.push({ sub: T.k, score: T.score, total: n, pct: pct, date: Date.now() });
    save();
    sync();
    var grade =
      pct >= 85
        ? 'Excellent work!'
        : pct >= 70
          ? 'Good job!'
          : pct >= 50
            ? 'Fair attempt'
            : 'Needs more practice';
    $('resGrade').textContent = grade;
    $('resFrac').textContent = T.score + ' of ' + n;
    var lines = [
      [esc(me().name) + ' · ' + esc(QUIZ[T.k].name), 'c'],
      ['✔ correct <b id="tC">0</b>', 'g'],
      ['✘ wrong <b id="tW">0</b>', 'r'],
      ['… skipped <b id="tS">0</b>', 'y'],
      ['🔥 best streak <b id="tK">0</b>', 'p'],
      ['★ best score ' + stats(T.k).best + '%', 'y'],
      ['> ' + grade, 'c'],
    ];
    var term = $('term');
    term.innerHTML = '';
    lines.forEach(function (l, i) {
      var d = document.createElement('div');
      d.className = l[1];
      d.style.animationDelay = i * 0.28 + 0.3 + 's';
      d.innerHTML = l[0];
      term.appendChild(d);
    });
    countUp($('tC'), T.score, '');
    countUp($('tW'), wrong, '');
    countUp($('tS'), skipped, '');
    countUp($('tK'), T.best, '');
    var rv = $('review');
    rv.innerHTML = '';
    T.items.forEach(function (it, i) {
      var ok = it.pick >= 0 && it.opts[it.pick].ok;
      var d = document.createElement('div');
      d.className = 'rv';
      d.style.animationDelay = Math.min(i, 12) * 0.04 + 's';
      d.innerHTML =
        '<p class="q" style="padding:0">' +
        (i + 1) +
        '. ' +
        esc(it.q) +
        '</p>' +
        (ok
          ? '<p class="c">' + esc(it.opts[it.pick].t) + '</p>'
          : '<p class="a">' +
            (it.pick < 0 ? 'not answered' : esc(it.opts[it.pick].t) + ' - Wrong') +
            '</p>');
      rv.appendChild(d);
    });
    go('resultScreen');
    var fill = $('ringFill');
    fill.style.transition = 'none';
    fill.style.strokeDashoffset = 326.7;
    void fill.getBoundingClientRect();
    fill.style.transition = '';
    fill.style.strokeDashoffset = 326.7 * (1 - pct / 100);
    countUp($('resPct'), pct, '%');
    if (pct >= 70) setTimeout(confetti, 400);
  }
  $('retryBtn').addEventListener('click', function () {
    var k = T.k;
    dash();
    openSetup(k);
  });
  $('dashBtn').addEventListener('click', dash);

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.btn');
    if (!b || reduce) return;
    var r = document.createElement('span'),
      rc = b.getBoundingClientRect();
    r.className = 'rip';
    r.style.left = e.clientX - rc.left + 'px';
    r.style.top = e.clientY - rc.top + 'px';
    b.appendChild(r);
    setTimeout(function () {
      r.remove();
    }, 650);
  });
  setTimeout(sync, 0);
  if (db.current && isStaff(db.current)) staffView();
  else if (db.current && allowed(db.current) && me()) dash();
  else boot();
})();
